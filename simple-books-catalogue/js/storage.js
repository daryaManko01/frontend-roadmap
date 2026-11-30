export function getFavorites() {
    const stored =
        localStorage.getItem("favorites");

    const favorites = stored
        ? JSON.parse(stored)
        : [];

    return favorites;
}

export function saveFavorites(favorites) {
    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    )
}
