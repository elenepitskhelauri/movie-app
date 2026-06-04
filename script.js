async function searchMovie(){

    const movie =
        document.getElementById("movieInput").value;

    if(!movie) return;

    const response = await fetch(
    `https://www.omdbapi.com/?apikey=e9c2db89&s=${movie}`
);

    const data = await response.json();

    const container =
        document.getElementById("movies");

    container.innerHTML = "";

    if(data.Response === "False"){

        container.innerHTML =
        "<h2>No movies found</h2>";

        return;
    }

    data.Search.forEach(movie => {

        container.innerHTML += `
        <div class="movie-card">

            <img
            src="${
                movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450"
            }">

            <div class="movie-info">

                <h3>${movie.Title}</h3>

                <p>📅 ${movie.Year}</p>

                <p>🎞️ ${movie.Type}</p>

            </div>

        </div>
        `;

    });

}

document
.getElementById("movieInput")
.addEventListener("keypress", e => {

    if(e.key === "Enter")
        searchMovie();

});