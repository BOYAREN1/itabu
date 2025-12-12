import './Footer.css';
function Footer(){
    return(
        <footer className="site-footer">
            <div className="container footer-content">
                <div className="footer-left">
                    <p>&copy; 2025 ITRZN. Все права защищены.</p>
                    <div className="developer-contact">
                        Связь с разработчиками: <a href="mailto:dev@itrzn.ru">aamblack05@gmail.com</a>
                    </div>
                </div>
                <div className="social-links">
                    <a href="#" className="social-link">
                        <i className="fab fa-vk"></i>
                    </a>
                    <a href="#" className="social-link">
                        <i className="fab fa-telegram"></i>
                    </a>
                    <a href="#" className="social-link">
                        <i className="fab fa-github"></i>
                    </a>
                </div>
            </div>
        </footer>
)
}
export default Footer