// frontend/src/utils/media.js

/* ─────────────────────────────────────────────────────────────
 * Image helpers
 * ───────────────────────────────────────────────────────────── */
const unsplash = (photoId, w = 1200, q = 80) =>
    `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${w}&q=${q}`;

const pexels = (photoId, w = 1200) =>
    `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&w=${w}`;

/* ─────────────────────────────────────────────────────────────
 * EMPTY, READY-TO-LEASE SPACES
 * Each one was opened on its source page and checked as a real photo of
 * an empty room (no shelves, stock, people or furniture). Unsplash
 * License / Pexels License: free for commercial use.
 *
 * To add more: open a photo page on Unsplash, copy the part of the image
 * address after "photo-" (e.g. 1670895507188-20fe6ca26d6b) and add one
 * line below. Every new line adds variety automatically.
 * ───────────────────────────────────────────────────────────── */
const EMPTY_SPACES = {
    // Jose Llamas · empty room, one large window
    whiteShell: (w) => unsplash("1670895507188-20fe6ca26d6b", w),
    // Niels Kamphorst · empty white room, arched window and railing
    archedShell: (w) => unsplash("1634380444912-4cb2f17dc58c", w),
    // Almas Salakhov · empty floor, row of windows, steel beams
    steelBeamFloor: (w) => unsplash("1689194140386-5f721d3eb50d", w),
    // Pedro Miguel Aires · empty hall, columns and multiple windows
    columnHall: (w) => unsplash("1641625737684-87779db36805", w),
    // Pexels #1784543 · empty space, tiled floor, grid ceiling
    tiledShell: (w) => pexels("1784543", w),
};

/* One default empty-space photo per unit type (no two types share one). */
const TYPE_DEFAULT = {
    "Retail Shop": "tiledShell",
    "Anchor Store": "columnHall",
    "Office Suite": "steelBeamFloor",
    "Kiosk": "archedShell",
    "Food Court": "whiteShell",
};

const POOL_ORDER = Object.keys(EMPTY_SPACES);

/* ─────────────────────────────────────────────────────────────
 * Buildings & hero imagery
 * (facade, officeReady, atriumLobby and the drone poster are unchanged;
 * "interior" now uses an empty hall instead of a retail store.)
 * ───────────────────────────────────────────────────────────── */
export const SPATIAL_IMAGES = {
    facade:
        "https://assets.mixkit.co/videos/41539/41539-thumb-720-0.jpg",
    interior: EMPTY_SPACES.columnHall(1920),
    officeReady:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85",
    atriumLobby:
        "https://assets.mixkit.co/videos/31086/31086-thumb-720-0.jpg",
    skylineHorizon:
        "https://assets.mixkit.co/videos/2065/2065-thumb-720-0.jpg",
    ceiling:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85",
};

/**
 * Curated, verified architectural photography for landing page showcases.
 */
export const SHOWCASE_MEDIA = {
    exteriors: {
        towerA: "https://assets.mixkit.co/videos/41539/41539-thumb-720-0.jpg",
        towerB: "https://assets.mixkit.co/videos/40644/40644-thumb-720-0.jpg",
        pavilionC: "https://assets.mixkit.co/videos/41541/41541-thumb-720-0.jpg",
        annexD: "https://assets.mixkit.co/videos/29510/29510-thumb-720-0.jpg",
        skylineHero: "https://assets.mixkit.co/videos/4170/4170-thumb-720-0.jpg",
        plazaAerial: "https://assets.mixkit.co/videos/2065/2065-thumb-720-0.jpg",
        whiteFacade: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1400&q=85",
        glassTowers: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    },
    interiors: {
        grandAtrium: "https://assets.mixkit.co/videos/31086/31086-thumb-720-0.jpg",
        mallConcourse: "https://assets.mixkit.co/videos/6749/6749-thumb-720-0.jpg",
        executiveOffice: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
        columnHall: EMPTY_SPACES.columnHall(1400),
        steelFloor: EMPTY_SPACES.steelBeamFloor(1400),
        archedGallery: EMPTY_SPACES.archedShell(1400),
        whiteShowroom: EMPTY_SPACES.whiteShell(1400),
    },
};

/**
 * HD Architectural Drone Flythrough Assets (Mixkit Free License, 720p MP4)
 */
export const DRONE_MEDIA = {
    aerialDroneVideo:
        "https://assets.mixkit.co/videos/41539/41539-720.mp4",
    posterImage:
        "https://assets.mixkit.co/videos/41539/41539-thumb-720-0.jpg",
};

/**
 * Three selectable free-to-use architectural drone videos for the landing hero.
 * Each clip uses its exact matching frame thumbnail as poster so transitions
 * from poster to video are seamless, bright, and architecturally coherent.
 */
export const HERO_VIDEOS = [
    {
        id: "aerialOverview",
        label: "Skyscraper Aerial",
        tag: "Commercial Towers",
        caption: "Aerial drone view of modern glass commercial skyscrapers",
        src: "https://assets.mixkit.co/videos/41539/41539-720.mp4",
        poster: "https://assets.mixkit.co/videos/41539/41539-thumb-720-0.jpg",
    },
    {
        id: "buildingExterior",
        label: "Complex Orbit",
        tag: "Business & Retail Hub",
        caption: "Cinematic aerial orbit around a large shopping mall and business complex",
        src: "https://assets.mixkit.co/videos/31050/31050-720.mp4",
        poster: "https://assets.mixkit.co/videos/31050/31050-thumb-720-0.jpg",
    },
    {
        id: "urbanEnvironment",
        label: "District & Plaza",
        tag: "Building & Surroundings",
        caption: "Aerial architectural view of a modern commercial building and landscaped plaza",
        src: "https://assets.mixkit.co/videos/2065/2065-720.mp4",
        poster: "https://assets.mixkit.co/videos/2065/2065-thumb-720-0.jpg",
    },
];

/* Default image per unit type (used by the hero). All are empty rooms. */
export const UNIT_TYPE_IMAGES = Object.fromEntries(
    Object.entries(TYPE_DEFAULT).map(([type, key]) => [
        type,
        EMPTY_SPACES[key](1200),
    ]),
);

/* Stable string hash so a unit always gets the same photo. */
function hashId(value) {
    let h = 5381;
    const s = String(value);
    for (let i = 0; i < s.length; i += 1) {
        h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    }
    return h;
}

/**
 * Card image for a vacant unit.
 * Starts at the unit type's own photo and rotates through the other empty
 * spaces based on the unit id, so a page of cards of the same type does
 * not repeat one picture nine times.
 */
export function getUnitCardImage(unitType, id = "") {
    const defaultKey = TYPE_DEFAULT[unitType] || POOL_ORDER[0];
    const start = POOL_ORDER.indexOf(defaultKey);
    const offset = id === "" ? 0 : hashId(id) % POOL_ORDER.length;
    const key = POOL_ORDER[(start + offset) % POOL_ORDER.length];
    return EMPTY_SPACES[key](1200);
}
