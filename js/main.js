import { searchBooks } from "./api.js";

import {
    renderBooks,
    renderFavoritesTask
} from "./dom.js";

import {
    getFavorites,
    saveFavorites
} from "./storage.js";

const searchInput = document.querySelector(".search-form__input");
const searchBooksForm = document.querySelector(".search-form");

let books = [];
let favorites = books = getFavorites();

// Обработчик формы поиска

searchBooksForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchBooksHandler();
});


// Функция поиска и обработки книг

async function searchBooksHandler() {
    const searchValue = searchInput.value.trim();

    if (!searchValue) return;

    searchInput.value = "Loading books...";
    searchInput.disabled = true;

    try {
        const resultBook = await searchBooks(searchValue);

        books = resultBook.map((book) => {
            return {
                ...book,
                isFavorite: favorites.some(
                    (favorite) => favorite.id === book.id
                )
            };
        });

        renderBooks(books, toggleFavorite);
        renderFavoritesTask(favorites, toggleFavorite);

    } catch (error) {
        console.error(error);

    } finally {
        searchInput.value = searchValue;
        searchInput.disabled = false;
    }
}


// Функция добавления и удаления книг из избранного

function toggleFavorite(bookId) {
    const book = books.find((item) => item.id === bookId)
        || favorites.find((item) => item.id === bookId);

    if (!book) return;

    const isFavorite = favorites.some(
        (favorite) => favorite.id === bookId
    );

    if (isFavorite) {
        favorites = favorites.filter(
            (favorite) => favorite.id !== bookId
        );
    } else {
        favorites.push({
            ...book,
            isFavorite: true
        });
    }

    books = books.map((item) => {
        if (item.id === bookId) {
            return {
                ...item,
                isFavorite: !isFavorite
            };
        }

        return item;
    });

    saveFavorites(favorites);

    renderBooks(books, toggleFavorite);
    renderFavoritesTask(favorites, toggleFavorite);
}


// Отображение избранного при загрузке страницы
renderFavoritesTask(favorites, toggleFavorite);
renderBooks(books, toggleFavorite);