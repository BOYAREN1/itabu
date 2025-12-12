import React from 'react';
import { Link } from 'react-router-dom';
import './EnterprisesPage.css'

const EnterprisesPage = () => {
  const enterprises = [];

  return (
    <div className="enterprises-container">
      <div className="container">
        <div className="intro">
          <h1 className="intro-title">Наши Предприятия</h1>
          <p className="intro-subtitle">
            Ознакомьтесь с нашими предприятиями и их основными направлениями деятельности. 
            Каждое предприятие представляет уникальные решения в своей отрасли.
          </p>
        </div>

        <div className="enterprises-grid">
            <div className="enterprise-card">
              <div className="enterprise-header">
                <div className="enterprise-icon">
                  <i className="fas fa-building"></i>
                </div>
                <h2 className="enterprise-name">Название предприятия</h2>
              </div>
              
              <div className="enterprise-content">
                <p className="enterprise-short-desc">ровроыроеы</p>
                
                <div className="enterprise-meta">
                  <span className="meta-item">
                    <i className="fas fa-industry"></i>
                    ыррырыры
                  </span>
                  <span className="meta-item">
                    <i className="fas fa-users"></i>
                    рырыыры
                  </span>
                </div>
              </div>

              <div className="enterprise-footer">
                <Link 
                  to='/EnterpriseDetail'
                  className="details-link"
                >
                  Подробнее о предприятии
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
        </div>
        <div className="enterprises-grid">
            <div className="enterprise-card">
              <div className="enterprise-header">
                <div className="enterprise-icon">
                  <i className="fas fa-building"></i>
                </div>
                <h2 className="enterprise-name">Название предприятия</h2>
              </div>
              
              <div className="enterprise-content">
                <p className="enterprise-short-desc">ровроыроеы</p>
                
                <div className="enterprise-meta">
                  <span className="meta-item">
                    <i className="fas fa-industry"></i>
                    ыррырыры
                  </span>
                  <span className="meta-item">
                    <i className="fas fa-users"></i>
                    рырыыры
                  </span>
                </div>
              </div>

              <div className="enterprise-footer">
                <Link 
                  to='/EnterpriseDetail'
                  className="details-link"
                >
                  Подробнее о предприятии
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default EnterprisesPage;