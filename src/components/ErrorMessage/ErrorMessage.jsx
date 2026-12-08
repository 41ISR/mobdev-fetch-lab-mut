import './ErrorMessage.css';

function ErrorMessage({ message }) {
    return (
        <div className="error-message" role="alert">
            <p className="error-message__title">Что-то пошлый</p>
            <p className="error-message__text">
                {message || 'Сервис недоступен'}
            </p>
        </div>
    );
}

export default ErrorMessage;