import "./App.css";

function App() {

  const movies = [

    {
      title: "Avengers Endgame",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
      link:
        "https://www.youtube.com/watch?v=TcMBFSGVi1c",
    },

    {
      title: "Joker",
      image:
        "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500",
      link:
        "https://www.youtube.com/watch?v=zAGVQLHvwOY",
    },

    {
      title: "Interstellar",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500",
      link:
        "https://www.youtube.com/watch?v=zSWdZVtXT7E",
    },

  ];

  return (

    <div>

      {/* Header */}

      <header className="header">

        <h1>🎬 MovieFlix</h1>

        <nav>
          <a href="/">Home</a>
          <a href="/">Movies</a>
          <a href="/">Trending</a>
          <a href="/">Contact</a>
        </nav>

      </header>


      {/* Hero Section */}

      <section className="hero">

        <h2>
          Unlimited Movies, TV Shows & More
        </h2>

        <p>
          Discover the best movies recommended for you.
        </p>

        <button>
          Explore Movies
        </button>

      </section>


      {/* Movies Section */}

      <section className="movies-section">

        <h2 className="section-title">
          Recommended Movies
        </h2>

        <div className="movie-container">

          {movies.map((movie, index) => (

            <div className="movie-card" key={index}>

              <img
                src={movie.image}
                alt={movie.title}
              />

              <h3>{movie.title}</h3>

              <a
                href={movie.link}
                target="_blank"
                rel="noreferrer"
              >

                <button>
                  Watch Trailer
                </button>

              </a>

            </div>

          ))}

        </div>

      </section>


      {/* Footer */}

      <footer className="footer">

        <p>
          © 2026 MovieFlix | Built with React.js
        </p>

      </footer>

    </div>

  );
}

export default App;
