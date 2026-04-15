const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/moviedb");
// Create Schema
const movieSchema = new mongoose.Schema({
    name: String,
    year: Number
});

// Create Model
const Movie = mongoose.model("Movie", movieSchema);

// CREATE (multiple using variable)
async function createMovies() {

    const moviesData = [
        { name: "Avengers", year: 2019 },
        { name: "Iron Man", year: 2008 },
        { name: "Spider Man", year: 2021 }
    ];

    await Movie.insertMany(moviesData);
    console.log("Movies Added");
}

// READ
async function getMovies() {
    const movies = await Movie.find();
    console.log(movies);
}

// UPDATE
async function updateMovie() {
    await Movie.updateOne({ name: "Avengers" }, { year: 2020 });
    console.log("Movie Updated");
}

// DELETE
async function deleteMovie() {
    await Movie.deleteOne({ name: "Avengers" });
    console.log("Movie Deleted");
}

// Call function
createMovies();
// getMovies();
// updateMovie();
// deleteMovie();