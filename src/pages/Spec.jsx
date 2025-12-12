import { Link } from 'react-router-dom';

import bd from '../Data/bd.json';
import './Spec.css'

function Spec() {
  return (
    <>
      <div className="spec">
        <section className="hero">
          <div className="container">
            <h2 className="disclamer-h">Добро пожаловать на ITRZN!</h2>
            <p className="disclamer-p">
              Данный обзор (и подобные ему) является КРАТКОЙ справкой, которая сделана с целью формирования БАЗОВОГО представления о направлении. Для изучения БОЛЕЕ ПОДРОБНОЙ информации следует обратиться к КОНКРЕТНОМУ ВУЗу с конкретной образовательной программой, где описаны все тонкости и подробности по освоению какого-либо направления.
            </p>
          </div>
        </section>
        <div className="tiles-container">
          {Object.values(bd).map(item => 
            <div key={item.id} className="tile">
              <h3>{item.group}</h3>
              <p>{item.discription}</p>
              <Link to={item.link} className="tile-link">
                Подробнее
              </Link>
            </div>            
          )}
        </div>
      </div>
    </>
  );
}

export default Spec;