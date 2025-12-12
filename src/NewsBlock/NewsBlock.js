import './NewsBlock.css';
import gifImage from './loading.gif';

function NewsBlock() {
  return(
    <section className="news-container">
      <h2 className="news-section-title">Последние новости</h2>
      
      <div className="news-grid">
        {/* Главная большая новость */}
        <article className="news-item main-news">
          <a href="#" className="news-link">
            <img src={gifImage} alt="Главная новость" className="news-image" />
            <div className="news-content">
              <h3 className="news-title">Заголовок новости</h3>
              <p className="news-excerpt">Описание новости...</p>
              <span className="news-date">Дата</span>
            </div>
          </a>
        </article>
        
        {/* Блок с маленькими новостями */}
        <div className="side-news">
          <article className="news-item">
            <a href="#" className="news-link">
              <img src={gifImage} alt="Новость" className="news-image" />
              <div className="news-content">
                <h3 className="news-title">Заголовок новости</h3>
                <p className="news-excerpt">Описание...</p>
                <span className="news-date">Дата</span>
              </div>
            </a>
          </article>
          
          <article className="news-item">
            <a href="#" className="news-link">
              <img src={gifImage} alt="Новость" className="news-image" />
              <div className="news-content">
                <h3 className="news-title">Заголовок новости</h3>
                <p className="news-excerpt">Описание...</p>
                <span className="news-date">Дата</span>
              </div>
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}

export default NewsBlock;