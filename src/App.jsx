import './App.css';
import Footer from './Footer/Footer';
import { Routes, Route, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Правильный импорт Font Awesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faUser, faCodeBranch, faUserGraduate, faBookOpen, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

import Spec from './pages/Spec';
import HomePage from './pages/HomePage';
import EnterprisesPage from './pages/EnterprisesPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';
import Group from './pages/Group';
import EnterpriseDetail from './pages/EnterpriseDetail';
import AbiturientPage from './pages/AbiturientPage';
import WorkInProgres from './pages/WorkInProgres';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Закрытие меню при клике вне его области
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMenuOpen && !e.target.closest('.nav') && !e.target.closest('.mobile-menu-btn')) {
        closeMenu();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Блокировка прокрутки при открытом меню
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container header-container">
          <div className="logo-title">
            <div className="logo">
              <img 
                src="https://repository-images.githubusercontent.com/410214337/070f2aba-d9d6-4699-b887-9a0f29015b1b" 
                alt="Логотип" 
              />
            </div>
            <div className="site-title">
              <h1>ITRZN</h1>
            </div>
          </div>
          
          <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
            <NavLink className="nav-link" to="/HomePage" onClick={closeMenu}>
              <FontAwesomeIcon icon={faHome} /> Главная
            </NavLink>
            <NavLink className="nav-link" to="/Spec" onClick={closeMenu}>
              <FontAwesomeIcon icon={faCodeBranch} /> Направления
            </NavLink>
            <NavLink className="nav-link" to="/AbiturientPage" onClick={closeMenu}>
              <FontAwesomeIcon icon={faBookOpen} /> Абитуриенту
            </NavLink>
            {/*<NavLink className="nav-link" to="/CompanyWorks" onClick={closeMenu}>
              <FontAwesomeIcon icon={faUserGraduate} /> Предприятия
            </NavLink>
            
            <NavLink className="nav-link" to="/LoginPage" onClick={closeMenu}>
              <FontAwesomeIcon icon={faUser} /> Вход
            </NavLink>*/}
          </nav>
          
          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Меню">
            <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
          </button>
        </div>
      </header>
      
      {/* Overlay для мобильного меню */}
      <div className={`mobile-menu-overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
      
      <Routes>
        <Route path='/HomePage' element={<HomePage />} />
        <Route path='/Spec' element={<Spec />} />
        <Route path='/CompanyWorks' element={<EnterprisesPage />} />
        <Route path='/LoginPage' element={<LoginPage />} />
        <Route path="/group/:groupId" element={<Group />} />
        <Route path='/EnterpriseDetail' element={<EnterpriseDetail />} />
        <Route path='/AbiturientPage' element={<AbiturientPage />} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>  
      <WorkInProgres/>        
      <Footer/>
    </>
  );
}

export default App;