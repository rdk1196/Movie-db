const personalMovieDb = {
  count: 0,
  movies: {},
  actors: {},
  genres: [],
  privat: false,
  start: function () {
    this.count = +prompt("Сколько фильмов вы уже посмотрели?");

    while (this.count <= 0 || isNaN(this.count) || !Number.isInteger(this.count)) {
      this.count = +prompt("Сколько фильмов вы уже посмотрели?");
    }
  },
  rememberMyFilms: function () {
    for (let setOfQuestions = 0; setOfQuestions < 2; setOfQuestions++) {
      let lastWatchedMovie = prompt("Один из последниx просмотренных фильмов?"),
        movieRating = +prompt("На сколько оцените его");

      if (
        lastWatchedMovie === null ||
        lastWatchedMovie.length === 0 ||
        lastWatchedMovie.length > 50 ||
        isNaN(movieRating) ||
        movieRating <= 0
      ) {
        setOfQuestions -= 1;
      } else {
        this.movies[lastWatchedMovie] = movieRating;
      }
    }
  },
  detectPersonalLevel: function () {
    if (this.count < 10) {
      console.log("Просмотрено мало фильмов");
    } else if (this.count <= 30) {
      console.log("Вы классический зритель");
    } else if (this.count > 30) {
      console.log("Вы киноман");
    } else {
      console.log("Произошла ошибка");
    }
  },
  showMyDB: function () {
    if (this.privat === false) {
      console.log(this);
    } else {
      console.log("No access, personalMovieDb is private");
    }
  },
  writeYourGenres: function () {
    for (let setOfQuestions = 0; setOfQuestions <= 2; setOfQuestions++) {
      let favoriteGenre = prompt(
        `Ваш любимый жанр под номером ${setOfQuestions + 1}`,
      );
      if (favoriteGenre === null || favoriteGenre.trim() === "") {
        setOfQuestions--;
      } else {
        this.genres[setOfQuestions] = favoriteGenre.trim();
      }
    }
    this.genres.forEach((item, index) => {
      return console.log(`Любимый жанр #${index + 1} - это ${item}`);
    });
  },
  toggleVisibleMyDB: function () {
    this.privat = !this.privat;
  },
};
personalMovieDb.writeYourGenres();
personalMovieDb.showMyDB();
