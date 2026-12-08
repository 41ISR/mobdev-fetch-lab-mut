import MovieCard from '../MovieCard/MovieCard';
import './MovieList.css';

function MovieList({ movies }) {
    if (!movies || movies.length === 0) {
        return <p className="movie-list__empty">ишотушкмртгшт</p>;
    }

    return (
        <ul className="movie-list">
            {movies.map((item) => (
                <li key={item.imdbID} className="movie-list__item">
                    <MovieCard movie={item} />
                </li>
            ))}
        </ul>
    );
}

export default MovieList;