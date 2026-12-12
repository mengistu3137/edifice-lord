/**
 * Authentic high-resolution commercial real estate photography
 * Curated for modern retail storefronts, executive office suites, and atrium spaces.
 */
export const SPATIAL_IMAGES = {
    // Prime street & promenade glass facade exterior (modern commercial tower)
    facade:
        "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1920&q=85",

    // Sunlit, high-ceiling luxury retail shop floor ready for move-in & boutique fit-out
    interior:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=85",

    // Corporate executive office suite with panoramic floor-to-ceiling glass city view
    officeReady:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85",

    // Grand multi-level pedestrian shopping atrium and natural daylight arcade
    atriumLobby:
        "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1920&q=85",
};

export const UNIT_TYPE_IMAGES = {
    // Flagship boutique / retail shop with double-height glass line
    "Retail Shop":
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",

    // Major anchor department store / high-visibility corner space
    "Anchor Store":
        "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80",

    // Move-in ready corporate office suite with city skyline views
    "Office Suite":
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",

    // High-footfall central atrium kiosk / boutique pavilion
    "Kiosk":
        "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1200&q=80",

    // Culinary counter & cafe dining terrace
    "Food Court":
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
};

export function getUnitCardImage(unitType, id = "") {
    return UNIT_TYPE_IMAGES[unitType] || SPATIAL_IMAGES.facade;
}