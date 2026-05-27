import "./App.css";

function App() {

  const movies = [

    {
      title: "Avengers Endgame",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
    },

    {
      title: "Joker",
      image:
        "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500",
    },

    {
      title: "Interstellar",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500",
    },

  ];

  return (
    <div className="app">

      <h1 className="heading">
        🎬 Movie Recommendation System
      </h1>

      <div className="movie-container">

        {movies.map((movie, index) => (

          <div className="movie-card" key={index}>

            <img
              src={movie.image}
              alt={movie.title}
            />

            <h2>{movie.title}</h2>

            <button>
              Watch Now
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;
