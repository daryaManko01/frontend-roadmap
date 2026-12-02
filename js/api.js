export async function searchBooks(searchValue) {
    const params = new URLSearchParams({
        q: searchValue,
        limit: "10",
        fields: "key,title,author_name,first_publish_year,cover_i"
    });

    const response = await fetch(
        `https://openlibrary.org/search.json?${params}`
    );

    if (!response.ok) {
        throw new Error("Failed to load books");
    }

    const result = await response.json();

    const resultBook = result.docs.map((book) => {
        return {
            id: book.key,
            name: book.title,
            author: book.author_name?.[0] || "Unknown author",
            year: book.first_publish_year || "Unknown year",
            image: book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "../assets/notFound.jpg",
            alt: `Cover for ${book.title}`,
            isFavorite: false
        };
    });

    return resultBook;
}
