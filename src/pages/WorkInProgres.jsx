
import './WorkInProgres.css';

function WorkInProgres() {
  return (
    <div className="under-development">
      <div className="development-container">
        <div className="development-content">
          <div className="development-icon">🚧</div>
          <h2 className="development-title">Сайт находится в разработке</h2>
          <p className="development-text">
            Мы активно работаем над улучшением платформы. Скоро здесь появится 
            много полезной информации для абитуриентов IT-вузов.
          </p>
        </div>
      </div>
    </div>
  );
}

export default WorkInProgres;