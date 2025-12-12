import './NavContentBlock.css';
import { NavLink } from 'react-router-dom';

function NavContentBlock() {
  return(
    <>
      <div className="container-navcontent">
            <div className="tiles">
                <div className="tile">
                    <div className="tile-content">
                        <div className="tile-text">
                            <h3><i className="fas fa-laptop-code"></i> Направления в IT</h3>
                            <p>Узнайте о различных направлениях в IT, которые предоставляют вузы России. Полный обзор специальностей и карьерных перспектив. Изучите современные технологии и выберите свой путь в IT-индустрии.</p>
                            <NavLink to="/Spec" className="tile-link">Подробнее</NavLink>
                        </div>
                        <div className="tile-image">
                            <img src="https://i.pinimg.com/1200x/9d/e5/ac/9de5ac8d0fb2911fb167683db0248d8a.jpg" alt="Направления в IT" />
                        </div>
                    </div>
                </div>
                
                {/*<div className="tile">
                    <div className="tile-content">
                        <div className="tile-text">
                            <h3><i className="fas fa-book-open"></i> База знаний</h3>
                            <p>Изучите полезные материалы, статьи и руководства для начинающих IT-специалистов. Все для вашего профессионального роста.</p>
                            <NavLink to="/glav-baza" className="tile-link">Подробнее</NavLink>
                        </div>
                        <div className="tile-image">
                            <img src="/images/knowledge-base.jpg" alt="База знаний" />
                        </div>
                    </div>
                </div>*/}

                <div className="tile">
                    <div className="tile-content">
                        <div className="tile-text">
                            <h3><i className="fas fa-graduation-cap"></i> Абитуриенту</h3>
                            <p>Всё, что нужно знать абитуриентам для поступления в IT-вузы и начала карьеры в IT. Советы, рекомендации и полезные ресурсы. Подготовка к экзаменам и выбор университета.</p>
                            <NavLink to="/AbiturientPage" className="tile-link">Подробнее</NavLink>
                        </div>
                        <div className="tile-image">
                            <img src="https://i.pinimg.com/736x/42/97/61/4297611a93aa7de261c85885f3f9c0d7.jpg" alt="Абитуриенту" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default NavContentBlock;