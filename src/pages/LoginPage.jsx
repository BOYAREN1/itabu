import { useState } from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Логика авторизации
        console.log('Login attempt:', { email, password, rememberMe });
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="login-icon">🔐</div>
                    <h1 className="login-title">Авторизация</h1>
                    <p className="login-subtitle">Введите ваши данные для входа</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="your@email.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className="form-label">Пароль</label>
                        <input
                            type="password"
                            id="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Введите пароль"
                        />
                    </div>

                    <div className="form-options">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="checkbox-input"
                            />
                            <span className="checkbox-custom"></span>
                            Запомнить меня
                        </label>
                        
                        <Link to="/forgot-password" className="forgot-link">
                            Забыли пароль?
                        </Link>
                    </div>

                    <button type="submit" className="login-button">
                        Войти
                    </button>
                </form>

                <div className="login-footer">
                    <p className="footer-text">
                        Нет аккаунта? <Link to="/register" className="register-link">Зарегистрироваться</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;