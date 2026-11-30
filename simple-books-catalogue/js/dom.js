export function renderBooks(books, onFavoriteClick) {
    const mainCard = document.querySelector(".catalog__grid");
    mainCard.innerHTML = "";

    for (const book of books) {
        const card = document.createElement("article");
        card.classList.add("book-card");

        const mainBlock = document.createElement("div");
        mainBlock.classList.add("text");

        const title = document.createElement("h2");
        title.textContent = book.name;
        title.classList.add("book-card__title");

        const author = document.createElement("p");
        author.textContent = book.author;
        author.classList.add("book-card__author");

        const year = document.createElement("p");
        year.textContent = book.year;
        year.classList.add("book-card__year");

        mainBlock.append(title, author, year);

        const addFavoritesBooks = document.createElement("button");
        addFavoritesBooks.classList.add(
            "book-card__favorite",
            "btn",
            "btn--icon"
        );

        const heartImg = document.createElement("img");

        if (!book.isFavorite) {
            heartImg.src = "../assets/heart.svg";
            heartImg.alt = "Add a book to favorites";
        } else {
            heartImg.src = "../assets/favoritesHeart.png";
            heartImg.alt = "Remove a book from favorites";
        }

        addFavoritesBooks.append(heartImg);

        addFavoritesBooks.addEventListener("click", () => {
            onFavoriteClick(book.id);
        });

        const addImageBooks = document.createElement("figure");
        addImageBooks.classList.add("book-card__cover");

        const cover = document.createElement("img");
        cover.src = book.image;
        cover.alt = book.alt;

        addImageBooks.append(cover);

        card.append(addImageBooks, addFavoritesBooks, mainBlock);
        mainCard.append(card);
    }
}


export function renderFavoritesTask(favorites, onFavoriteClick) {
    const favoriteCard = document.querySelector(".favorites__list");
    favoriteCard.innerHTML = "";

    for (const book of favorites) {
        const card = document.createElement("article");
        card.classList.add("favorites__card");

        const addImageBooks = document.createElement("figure");
        addImageBooks.classList.add("favorites__cover");

        const cover = document.createElement("img");
        cover.src = book.image;
        cover.alt = book.alt;

        addImageBooks.append(cover);

        const mainBlock = document.createElement("div");
        mainBlock.classList.add("text-favorites");

        const title = document.createElement("h2");
        title.textContent = book.name;
        title.classList.add("book-card__title");

        const author = document.createElement("p");
        author.textContent = book.author;
        author.classList.add("book-card__author");

        const year = document.createElement("p");
        year.textContent = book.year;
        year.classList.add("book-card__year");

        mainBlock.append(title, author, year);

        const addFavoritesBooks = document.createElement("button");
        addFavoritesBooks.classList.add(
            "btn",
            "btn--icon"
        );

        const heartImg = document.createElement("img");
        heartImg.src = "../assets/favoritesHeart.png";
        heartImg.alt = "Remove a book from favorites";

        addFavoritesBooks.append(heartImg);

        addFavoritesBooks.addEventListener("click", () => {
            onFavoriteClick(book.id);
        });

        card.append(addImageBooks, mainBlock, addFavoritesBooks);
        favoriteCard.append(card);
    }
}
