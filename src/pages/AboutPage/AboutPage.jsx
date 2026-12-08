import About from '../../components/About/About';
import './AboutPage.css';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
    const { Title, Year, Poster, Type, imdbID } = movie;

    return (
        <article className="movie-card">
            <Link to={`/movie/${imdbID}`} className="movie-card__poster-link">
                {Poster && Poster !== 'N/A' ? (
                    <img
                        className="movie-card__poster"
                        src={Poster}
                        alt={`Постер фильма ${Title}`}
                    />
                ) : (
                    <div className="movie-card__poster movie-card__poster--empty">
                        Постер отсутствует
                    </div>
                )}
            </Link>
            <h3 className="movie-card__title">{Title}</h3>
            <p className="movie-card__meta">
                {Year} • {Type}
            </p>
        </article>
    );
}

export default MovieCard;