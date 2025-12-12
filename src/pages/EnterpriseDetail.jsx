import React from 'react';
import { Link } from 'react-router-dom';
import './EnterpriseDetail.css';

const EnterpriseDetail = () => {
  

  return (
    <div className="enterprises-container">
      <div className="container">
        <Link to="/enterprises" className="back-link">
          <i className="fas fa-arrow-left"></i>
          Назад к списку
        </Link>

        <div className="enterprise-detail">
          <div className="detail-header">
            <div className="enterprise-icon large">
              <i className="fas fa-building"></i>
            </div>
            <div>
              <h1 className="detail-title">ZAVOD</h1>
              <div className="detail-meta">
                <span className="meta-badge">гойда</span>
                <span className="meta-badge">сво</span>
                <span className="meta-badge">орешник</span>
              </div>
            </div>
          </div>

          <div className="detail-content">
            <section className="detail-section">
              <h2>Спасибо вам за проявленный интерес к сестринскому делу, отличная работа. Это очень распространенное чувство самоуничижения. Слишком. Рядом с домами-союзниками и большими пуш-маунтинами родится забавная мышка. Мне все равно, мне все равно, я хочу, я хочу, мне все равно. Я не хотел ничего слишком многого. Не бойся, будь осторожен, будь осторожен, будь осторожен. В конце концов, Роналду, у тебя ведь будет завал, верно? Это называется подкладка для ног и набивка для набивки стоп. Полная клавиатура. Дафна. Единственный живой элемент на свете. Я с детства увлекаюсь телевидением. Я фанат Лео, его портфолио, карьеры, подростка и, например, карьеры в целом. Я бывал там раньше, Дейзи, Даниэль, я хочу пойти, я хочу расслабиться. Лаванда будет жить в течение нескольких лет. У всех макияж. Прическа. У тебя нет никакой хорошей компенсации. Медсестра ультразвукового отделения. За мое собственное вождение в нетрезвом виде. Тоже ручная работа. Домашние приправы, керамические сувениры, салат-гриль в мультиварке, салат с морковью и макаронами, но без алкоголя. Более чем на мгновение - самодельная подушка или подушка для подростка, удостоверение личности в бюро, lorem. Я не испытываю к этому ненависти, но я ненавижу это перед началом сезона. К сожалению, жизнь подчеркивает наличие ядовитых челюстей. Я хотел, чтобы впереди был ноль. Также важно начать свой собственный клинический туризм. Дэниел Ли. Однако управление экологическими данными имеет важное значение. К сожалению, участники с большими стрелками. Но в результате у Лео появились собственные питьевые зоны, и теперь он хочет пойти на курсы,</h2>
              <p></p>
            </section>

            <section className="detail-section">
              <h2>Основные направления</h2>
              <ul className="details-list">
                  <li>
                    <i className="fas fa-check"></i>
                    гойда
                  </li>
                  <li>
                    <i className="fas fa-check"></i>
                    гойда
                  </li>
                  <li>
                    <i className="fas fa-check"></i>
                    гойда
                  </li>
                  <li>
                    <i className="fas fa-check"></i>
                    гойда
                  </li>

              </ul>
            </section>

            <section className="detail-section">
              <h2>Контактная информация</h2>
              <div className="contact-info">
                <div className="contact-item">
                  <i className="fas fa-users"></i>
                  <span>77777777777777</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>77777777777777</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-calendar-alt"></i>
                  <span>77777777777777</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseDetail;