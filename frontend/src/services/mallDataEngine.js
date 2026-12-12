const BUILDINGS = [
    { code: "A", name: "Tower A — Grand Atrium" },
    { code: "B", name: "Tower B — East Promenade" },
    { code: "C", name: "Pavilion C — Culinary & Leisure" },
    { code: "D", name: "Annex D — Corporate & Suites" },
];

const WINGS = ["North", "South", "East", "West", "Central"];
const FLOORS = ["B1", "GF", "L01", "L02", "L03", "L04", "L05", "L06", "L07", "L08"];

const TENANT_POOL = [
    "Zara Flagship Ethiopia",
    "Tomoca Roasters Reserve",
    "Abyssinia Heritage Silks",
    "Addis Watch & Horology",
    "Solis Architectural Lighting",
    "Kaffa Artisan Gelato",
    "Bole Capital Advisory",
    "Meridian Optical Atelier",
    "Saffron & Teff Bistro",
    "Veloce Mobility Lounge",
    "Nile Leather & Bespoke",
    "Atelier Habesha Couture",
    "Kinetix Wellness Studio",
    "Atlas Cloud Systems",
    "Lumina Skincare Gallery",
    "Gondar Fine Jewelry",
    "Oromia Specialty Tea",
    "Vanguard Legal Partners",
    "Aurelia Home Furnishings",
    "Summit Dental Aesthetics",
    "Harar Spice Market Hall",
    "Crescent Private Banking",
    "Monolith Audio Lab",
    "Sovereign Travel Concierge",
];

function deterministicHash(seed) {
    let x = (seed ^ 0x9e3779b9) >>> 0;
    x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
    x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
    return (x ^ (x >>> 16)) >>> 0;
}

class MallDataEngine {
    constructor() {
        this.units = [];
        this.unitMap = new Map();
        this.fitOuts = new Map();
        this.leases = new Map();
        this.inquiries = [];

        this.seed10000Units();
        this.seedInitialFitOuts();
        this.seedInitialLeases();
        this.seedInitialInquiries();
    }

    seed10000Units() {
        let idx = 0;
        for (const bldg of BUILDINGS) {
            for (const wing of WINGS) {
                for (const floor of FLOORS) {
                    for (let n = 1; n <= 50; n++) {
                        idx++;
                        const h = deterministicHash(idx * 31 + bldg.code.charCodeAt(0));
                        const numStr = String(n).padStart(3, "0");
                        const wingChar = wing[0];
                        const id = `${bldg.code}-${wingChar}-${floor}-${numStr}`;

                        let unitType = "Retail Shop";
                        if (bldg.code === "D" && ["L04", "L05", "L06", "L07", "L08"].includes(floor)) {
                            unitType = "Office Suite";
                        } else if (bldg.code === "C" && (floor === "L02" || floor === "L03")) {
                            unitType = n % 3 === 0 ? "Retail Shop" : "Food Court";
                        } else if (wing === "Central" && (floor === "GF" || floor === "L01") && n <= 12) {
                            unitType = "Kiosk";
                        } else if (n <= 3 && (floor === "GF" || floor === "L01")) {
                            unitType = "Anchor Store";
                        } else if (h % 11 === 0) {
                            unitType = "Office Suite";
                        } else if (h % 9 === 0) {
                            unitType = "Food Court";
                        } else if (h % 7 === 0 && floor === "GF") {
                            unitType = "Kiosk";
                        }

                        let status;
                        const mod = h % 100;
                        if (mod < 18) {
                            status = "Available / Move-In Ready";
                        } else if (mod < 76) {
                            status = "Occupied - Paid";
                        } else if (mod < 85) {
                            status = "Occupied - Overdue / Arrears";
                        } else if (mod < 94) {
                            status = "Fit-Out Phase / Tenant Finishing";
                        } else {
                            status = "Under Maintenance / Inspection";
                        }

                        let areaSqm = 68 + (h % 140);
                        if (unitType === "Anchor Store") areaSqm = 420 + (h % 680);
                        else if (unitType === "Office Suite") areaSqm = 120 + (h % 260);
                        else if (unitType === "Kiosk") areaSqm = 14 + (h % 22);
                        else if (unitType === "Food Court") areaSqm = 42 + (h % 55);

                        const ratePerSqm =
                            floor === "GF" ? 1150 : floor === "L01" ? 920 : floor === "B1" ? 640 : 780;
                        const monthlyRentEtb = Math.round((areaSqm * ratePerSqm) / 500) * 500;
                        const isPoa =
                            unitType === "Anchor Store" ||
                            (unitType === "Office Suite" && areaSqm > 300) ||
                            (floor === "GF" && areaSqm > 180 && h % 3 === 0);

                        let featured = false;
                        let headline = `${unitType} · ${wing} Wing`;

                        if (id === "A-N-GF-001") {
                            unitType = "Anchor Store";
                            status = "Available / Move-In Ready";
                            areaSqm = 640;
                            featured = true;
                            headline = "Double-Height Corner Flagship";
                        } else if (id === "D-E-L08-042") {
                            unitType = "Office Suite";
                            status = "Available / Move-In Ready";
                            areaSqm = 285;
                            featured = true;
                            headline = "Panoramic Executive Horizon Suite";
                        } else if (id === "A-C-GF-006") {
                            unitType = "Kiosk";
                            status = "Available / Move-In Ready";
                            areaSqm = 24;
                            featured = true;
                            headline = "Grand Atrium Central Pavilion";
                        } else if (id === "C-W-L02-019") {
                            unitType = "Food Court";
                            status = "Available / Move-In Ready";
                            areaSqm = 78;
                            featured = true;
                            headline = "Culinary Terrace Corner Counter";
                        } else if (id === "B-S-GF-012") {
                            unitType = "Retail Shop";
                            status = "Available / Move-In Ready";
                            areaSqm = 112;
                            featured = true;
                            headline = "East Promenade Glass Frontage";
                        }

                        const isOccupied =
                            status !== "Available / Move-In Ready" &&
                            status !== "Under Maintenance / Inspection";
                        const tenantName = isOccupied ? TENANT_POOL[h % TENANT_POOL.length] : null;
                        const leaseId = isOccupied ? `LSE-2026-${String(10000 + idx)}` : null;

                        const unit = {
                            id,
                            unitNumber: id,
                            buildingCode: bldg.code,
                            buildingName: bldg.name,
                            wing,
                            floor,
                            unitType,
                            status,
                            monthlyRentEtb,
                            isPoa,
                            tenantName,
                            leaseId,
                            featured,
                            headline,
                            specs: {
                                areaSqm,
                                frontageMeters: Number((Math.sqrt(areaSqm) * 0.85).toFixed(1)),
                                ceilingHeightMeters: unitType === "Anchor Store" ? 6.4 : floor === "GF" ? 4.8 : 3.9,
                                powerCapacityKw: unitType === "Food Court" ? 65 : unitType === "Anchor Store" ? 120 : 35,
                                hvacTons: Number((areaSqm * 0.045).toFixed(1)),
                                glazingSpec:
                                    floor === "GF"
                                        ? "16mm Acoustic Low-Iron Tempered"
                                        : "12mm Double-Insulated Curtain Glass",
                                riserCode: `RSR-${bldg.code}${wingChar}-${floor}`,
                                exitDistanceMeters: 12 + (h % 24),
                            },
                        };

                        this.units.push(unit);
                        this.unitMap.set(id, unit);
                    }
                }
            }
        }
    }

    seedInitialFitOuts() {
        const fitOutUnits = this.units
            .filter((u) => u.status === "Fit-Out Phase / Tenant Finishing")
            .slice(0, 18);

        fitOutUnits.forEach((u, i) => {
            const monthlyRent = u.monthlyRentEtb;
            const approvedBudget = monthlyRent * (6 + (i % 4));
            const item1 = {
                id: `CAPEX-${u.id}-01`,
                date: "2026-09-14",
                receiptRef: `RCP-774${i}1`,
                vendor: "Addis MEP & Ducting Engineering PLC",
                scopeCategory: "HVAC & MEP",
                description: "Branch chilled-water cassette installation & balancing dampers",
                amountEtb: Math.round(approvedBudget * 0.32),
                verifiedBy: "Eng. Dawit Tesfaye",
            };
            const item2 = {
                id: `CAPEX-${u.id}-02`,
                date: "2026-10-03",
                receiptRef: `RCP-881${i}4`,
                vendor: "Travertine & Terrazzo Works",
                scopeCategory: "Flooring & Stone",
                description: "Self-leveling screed and honed limestone perimeter slab",
                amountEtb: Math.round(approvedBudget * 0.28),
                verifiedBy: "Arch. Helena Mekonnen",
            };
            const spent = item1.amountEtb + item2.amountEtb;
            const abatedMonthsUsed = 1;
            const remaining = Math.max(0, approvedBudget - monthlyRent * abatedMonthsUsed);
            const rollover = Math.ceil(remaining / monthlyRent);

            this.fitOuts.set(u.id, {
                unitId: u.id,
                unitNumber: u.unitNumber,
                buildingName: u.buildingName,
                wing: u.wing,
                floor: u.floor,
                tenantName: u.tenantName || "Boutique Concept Tenant",
                leaseId: u.leaseId || `LSE-2026-FIT-${i + 1}`,
                monthlyRentEtb: monthlyRent,
                approvedBudgetEtb: approvedBudget,
                spentCapExEtb: spent,
                remainingCreditEtb: remaining,
                abatedMonthsUsed,
                rolloverMonthsRemaining: rollover,
                progressPct: Math.min(100, Math.round((spent / approvedBudget) * 100)),
                targetHandoverDate: "2027-01-15",
                capExItems: [item1, item2],
                abatementHistory: [
                    {
                        id: `ABT-${u.id}-01`,
                        periodLabel: "November 2026",
                        rentOffsetEtb: monthlyRent,
                        remainingCreditAfterEtb: remaining,
                        appliedAt: "2026-11-01",
                    },
                ],
            });
        });
    }

    seedInitialLeases() {
        const overdueUnits = this.units
            .filter((u) => u.status === "Occupied - Overdue / Arrears")
            .slice(0, 22);
        const paidUnits = this.units
            .filter((u) => u.status === "Occupied - Paid")
            .slice(0, 28);

        [...overdueUnits, ...paidUnits].forEach((u, i) => {
            const isOverdue = u.status === "Occupied - Overdue / Arrears";
            const monthsMissed = isOverdue ? 1 + (i % 2) : 0;
            const arrearsEtb = monthsMissed * u.monthlyRentEtb;
            const daysOverdue = isOverdue ? 8 + ((i * 7) % 38) : 0;
            const leaseId = u.leaseId || `LSE-2026-${90000 + i}`;

            this.leases.set(leaseId, {
                leaseId,
                unitId: u.id,
                unitNumber: u.unitNumber,
                buildingName: u.buildingName,
                floor: u.floor,
                unitType: u.unitType,
                tenantName: u.tenantName || TENANT_POOL[i % TENANT_POOL.length],
                tenantContact: `leasing-ops@${(u.tenantName || "tenant").toLowerCase().replace(/[^a-z]/g, "").slice(0, 10)}.com`,
                startDate: "2025-03-01",
                endDate: "2029-02-28",
                monthlyRentEtb: u.monthlyRentEtb,
                securityDepositEtb: u.monthlyRentEtb * 3,
                depositVaultRef: `VLT-ESC-${String(4100 + i)}`,
                depositStatus: isOverdue && daysOverdue > 30 ? "Partial Lien" : "Held in Escrow",
                arrearsEtb,
                daysOverdue,
                reminderStatus: isOverdue
                    ? daysOverdue > 25
                        ? "Escalated - Final Demand"
                        : "Sent - 1st Notice"
                    : "Settled",
                lastReminderAt: isOverdue ? "2026-11-18" : null,
                lastPaymentDate: isOverdue ? "2026-09-29" : "2026-11-04",
                paymentStatus: isOverdue ? "Overdue / Arrears" : "Paid",
            });
        });
    }

    seedInitialInquiries() {
        this.inquiries = [
            {
                id: "INQ-2026-104",
                inquiryType: "Lease Request",
                unitId: "A-N-GF-001",
                unitNumber: "A-N-GF-001",
                floor: "GF",
                areaSqm: 640,
                companyName: "Nordic Home & Living PLC",
                contactName: "Sara Abebe",
                email: "sara.abebe@nordichome.et",
                phone: "+251 911 248 910",
                preferredDate: "2026-12-02",
                notes: "Flagship showroom inquiry requesting 5-year term with mezzanine fit-out option.",
                createdAt: "2026-11-24T14:20:00Z",
                status: "Under Review",
            },
        ];
    }

    getPortfolioSummary() {
        let availableCount = 0;
        let occupiedPaidCount = 0;
        let overdueArrearsCount = 0;
        let fitOutCount = 0;
        let maintenanceCount = 0;
        let totalMonthlyBillingEtb = 0;
        let totalArrearsEtb = 0;

        for (const u of this.units) {
            if (u.status === "Available / Move-In Ready") availableCount++;
            else if (u.status === "Occupied - Paid") {
                occupiedPaidCount++;
                totalMonthlyBillingEtb += u.monthlyRentEtb;
            } else if (u.status === "Occupied - Overdue / Arrears") {
                overdueArrearsCount++;
                totalMonthlyBillingEtb += u.monthlyRentEtb;
                totalArrearsEtb += u.monthlyRentEtb;
            } else if (u.status === "Fit-Out Phase / Tenant Finishing") {
                fitOutCount++;
            } else {
                maintenanceCount++;
            }
        }

        let activeFitOutCreditEtb = 0;
        for (const f of this.fitOuts.values()) {
            activeFitOutCreditEtb += f.remainingCreditEtb;
        }

        const leased = occupiedPaidCount + overdueArrearsCount + fitOutCount;
        const occupancyRatePct = Number(((leased / this.units.length) * 100).toFixed(1));

        return {
            totalUnits: this.units.length,
            availableCount,
            occupiedPaidCount,
            overdueArrearsCount,
            fitOutCount,
            maintenanceCount,
            totalMonthlyBillingEtb,
            totalArrearsEtb,
            activeFitOutCreditEtb,
            occupancyRatePct,
        };
    }

    queryUnits(params = {}) {
        const q = (params.search || "").trim().toLowerCase();
        const minSize = params.minSize ?? 0;
        const maxSize = params.maxSize ?? 100000;

        const filtered = this.units.filter((u) => {
            if (params.featuredOnly && !u.featured) return false;
            if (params.vacantOnly && u.status !== "Available / Move-In Ready") return false;
            if (params.building && params.building !== "ALL" && u.buildingCode !== params.building)
                return false;
            if (params.wing && params.wing !== "ALL" && u.wing !== params.wing) return false;
            if (params.floor && params.floor !== "ALL" && u.floor !== params.floor) return false;
            if (params.type && params.type !== "ALL" && u.unitType !== params.type) return false;
            if (params.status && params.status !== "ALL" && u.status !== params.status) return false;
            if (u.specs.areaSqm < minSize || u.specs.areaSqm > maxSize) return false;

            if (q) {
                const matchId = u.unitNumber.toLowerCase().includes(q);
                const matchTenant = u.tenantName ? u.tenantName.toLowerCase().includes(q) : false;
                const matchLease = u.leaseId ? u.leaseId.toLowerCase().includes(q) : false;
                const matchHeadline = u.headline.toLowerCase().includes(q);
                if (!matchId && !matchTenant && !matchLease && !matchHeadline) return false;
            }

            return true;
        });

        const limit = Math.min(100, Math.max(6, params.limit ?? 30));
        const total = filtered.length;
        const totalPages = Math.max(1, Math.ceil(total / limit));
        const page = Math.min(totalPages, Math.max(1, params.page ?? 1));
        const start = (page - 1) * limit;
        const items = filtered.slice(start, start + limit);

        return { items, total, page, limit, totalPages };
    }

    getUnitById(id) {
        return this.unitMap.get(id);
    }

    updateUnitStatus(id, status) {
        const unit = this.unitMap.get(id);
        if (!unit) return null;
        unit.status = status;
        return unit;
    }

    getFitOuts() {
        return Array.from(this.fitOuts.values());
    }

    addFitOutCapEx(unitId, payload) {
        const ledger = this.fitOuts.get(unitId);
        if (!ledger) return null;
        const newItem = {
            ...payload,
            id: `CAPEX-${unitId}-${ledger.capExItems.length + 1}`,
            date: new Date().toISOString().slice(0, 10),
        };
        ledger.capExItems.unshift(newItem);
        ledger.spentCapExEtb += payload.amountEtb;
        const totalAbatedSoFar = ledger.abatementHistory.reduce(
            (acc, a) => acc + a.rentOffsetEtb,
            0
        );
        if (ledger.spentCapExEtb > ledger.approvedBudgetEtb) {
            ledger.approvedBudgetEtb = ledger.spentCapExEtb;
        }
        ledger.remainingCreditEtb = Math.max(0, ledger.approvedBudgetEtb - totalAbatedSoFar);
        ledger.rolloverMonthsRemaining = Math.ceil(
            ledger.remainingCreditEtb / ledger.monthlyRentEtb
        );
        ledger.progressPct = Math.min(
            100,
            Math.round((ledger.spentCapExEtb / ledger.approvedBudgetEtb) * 100)
        );
        return ledger;
    }

    runMonthlyRentAbatement(unitId, periodLabel) {
        const ledger = this.fitOuts.get(unitId);
        if (!ledger || ledger.remainingCreditEtb <= 0) return ledger ?? null;

        const offset = Math.min(ledger.monthlyRentEtb, ledger.remainingCreditEtb);
        ledger.remainingCreditEtb = Math.max(0, ledger.remainingCreditEtb - offset);
        ledger.abatedMonthsUsed += 1;
        ledger.rolloverMonthsRemaining = Math.ceil(
            ledger.remainingCreditEtb / ledger.monthlyRentEtb
        );

        const monthNames = [
            "December 2026",
            "January 2027",
            "February 2027",
            "March 2027",
            "April 2027",
            "May 2027",
            "June 2027",
        ];
        const label =
            periodLabel || monthNames[(ledger.abatedMonthsUsed - 1) % monthNames.length];

        ledger.abatementHistory.unshift({
            id: `ABT-${unitId}-${ledger.abatementHistory.length + 1}`,
            periodLabel: label,
            rentOffsetEtb: offset,
            remainingCreditAfterEtb: ledger.remainingCreditEtb,
            appliedAt: new Date().toISOString().slice(0, 10),
        });

        return ledger;
    }

    getLeases(filterStatus, search) {
        const q = (search || "").trim().toLowerCase();
        return Array.from(this.leases.values()).filter((l) => {
            if (filterStatus && filterStatus !== "ALL" && l.paymentStatus !== filterStatus)
                return false;
            if (q) {
                return (
                    l.leaseId.toLowerCase().includes(q) ||
                    l.unitNumber.toLowerCase().includes(q) ||
                    l.tenantName.toLowerCase().includes(q)
                );
            }
            return true;
        });
    }

    sendLeaseReminder(leaseId) {
        const lease = this.leases.get(leaseId);
        if (!lease) return null;
        lease.reminderStatus =
            lease.reminderStatus === "Sent - 1st Notice"
                ? "Escalated - Final Demand"
                : "Sent - 1st Notice";
        lease.lastReminderAt = new Date().toISOString().slice(0, 10);
        return lease;
    }

    settleLeasePayment(leaseId) {
        const lease = this.leases.get(leaseId);
        if (!lease) return null;
        lease.arrearsEtb = 0;
        lease.daysOverdue = 0;
        lease.paymentStatus = "Paid";
        lease.reminderStatus = "Settled";
        lease.depositStatus = "Held in Escrow";
        lease.lastPaymentDate = new Date().toISOString().slice(0, 10);

        const unit = this.unitMap.get(lease.unitId);
        if (unit) {
            unit.status = "Occupied - Paid";
        }
        return lease;
    }

    getInquiries() {
        return this.inquiries;
    }

    createInquiry(payload) {
        const record = {
            ...payload,
            id: `INQ-2026-${105 + this.inquiries.length}`,
            createdAt: new Date().toISOString(),
            status: payload.inquiryType === "Physical Inspection" ? "Scheduled" : "Received",
        };
        this.inquiries.unshift(record);
        return record;
    }
}

export const mallEngine = new MallDataEngine();