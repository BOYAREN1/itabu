import { Link } from 'react-router-dom';
import './NotFoundPage.css';

function NotFoundPage() {
    return (
        <div className="not-found-container">
            <div className="not-found-content">
                <div className="error-graphic">
                    <div className="error-code">404</div>
                    <div className="error-icon">🚀</div>
                </div>
                
                <div className="not-found-text">
                    <h1 className="error-title">Страница не найдена</h1>
                    <p className="error-description">
                        Запрашиваемая страница потерялась в космическом пространстве. 
                        Возможно, она была перемещена или больше не существует.
                    </p>
                    
                    <div className="error-actions">
                        <Link to="/HomePage" className="home-button">
                            Вернуться на главную
                        </Link>
                        <button className="back-button" onClick={() => window.history.back()}>
                            Назад
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NotFoundPage;