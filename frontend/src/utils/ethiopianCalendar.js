export const ETHIOPIAN_MONTHS = [
    { number: 1, name: 'Meskerem', nameAm: 'መስከረም' },
    { number: 2, name: 'Tikimt', nameAm: 'ጥቅምት' },
    { number: 3, name: 'Hidar', nameAm: 'ኅዳር' },
    { number: 4, name: 'Tahsas', nameAm: 'ታኅሣሥ' },
    { number: 5, name: 'Tir', nameAm: 'ጥር' },
    { number: 6, name: 'Yekatit', nameAm: 'የካቲት' },
    { number: 7, name: 'Megabit', nameAm: 'መጋቢት' },
    { number: 8, name: 'Miazia', nameAm: 'ሚያዝያ' },
    { number: 9, name: 'Ginbot', nameAm: 'ግንቦት' },
    { number: 10, name: 'Sene', nameAm: 'ሰኔ' },
    { number: 11, name: 'Hamle', nameAm: 'ሐምሌ' },
    { number: 12, name: 'Nehase', nameAm: 'ነሐሴ' },
    { number: 13, name: 'Pagume', nameAm: 'ጳጉሜን' },
]

const JDN_OFFSET = 1723856
const UNIX_EPOCH_JDN = 2440588
const MS_PER_DAY = 86_400_000
const pad = (n) => String(n).padStart(2, '0')

export const isEthLeapYear = (year) => year % 4 === 3
export const daysInEthMonth = (year, month) =>
    month < 13 ? 30 : isEthLeapYear(year) ? 6 : 5

/** Ethiopian y/m/d -> Date (00:00 UTC) */
export const ethToDate = (y, m, d) =>
    new Date((JDN_OFFSET + 365 * y + Math.floor(y / 4) + 30 * m + d - 31 - UNIX_EPOCH_JDN) * MS_PER_DAY)

/** Date -> { year, month, day } in the Ethiopian calendar (UTC date) */
export const dateToEth = (date) => {
    const jdn = Math.floor(new Date(date).getTime() / MS_PER_DAY) + UNIX_EPOCH_JDN
    const days = jdn - JDN_OFFSET
    const r = days % 1461
    const n = (r % 365) + 365 * Math.floor(r / 1460)
    return {
        year: 4 * Math.floor(days / 1461) + Math.floor(r / 365) - Math.floor(r / 1460),
        month: Math.floor(n / 30) + 1,
        day: (n % 30) + 1,
    }
}

export const dateToIso = (d) =>
    `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`

export const ethToIso = (y, m, d) => dateToIso(ethToDate(y, m, d))

export const isoToEth = (value) => {
    if (!value) return null
    if (typeof value === 'object') {
        if (value instanceof Date) return dateToEth(value)
        if (value.year && value.month && value.day) {
            return { year: Number(value.year), month: Number(value.month), day: Number(value.day) }
        }
        return null
    }
    const str = String(value).trim()
    if (!str || str.startsWith('[object')) return null
    const d = new Date(str.includes('T') ? str : `${str.slice(0, 10)}T00:00:00Z`)
    return Number.isNaN(d.getTime()) ? null : dateToEth(d)
}

// "Today" in Africa/Addis_Ababa (UTC+3)
const addisNow = () => new Date(Date.now() + 3 * 60 * 60 * 1000)
export const getTodayEth = () => dateToEth(addisNow())
export const getTodayIso = () => dateToIso(addisNow())

export const getEthMonthName = (month) => ETHIOPIAN_MONTHS[month - 1]?.name ?? ''

export const formatEthDate = (value) => {
    const e = isoToEth(value)
    return e ? `${e.day} ${getEthMonthName(e.month)} ${e.year}` : '—'
}