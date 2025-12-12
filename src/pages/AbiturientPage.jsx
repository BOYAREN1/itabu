// pages/AbiturientPage.js
import './AbiturientPage.css';
import { useState, useEffect, useRef } from 'react';

function AbiturientPage() {
  const [activeSection, setActiveSection] = useState('guide');
  const [isScrolled, setIsScrolled] = useState(false);
  const sectionsRef = useRef({});
  const observerRef = useRef(null);

  // Регистрируем секции для Intersection Observer
  const registerSection = (id, element) => {
    if (element) {
      sectionsRef.current[id] = element;
    }
  };

  // Обработчик клика по навигации
  const handleNavClick = (sectionId, e) => {
    e.preventDefault();
    setActiveSection(sectionId);
    
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Эффект для отслеживания скролла навигации
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Эффект для Intersection Observer
  useEffect(() => {
    // Создаем наблюдателя
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Находим id секции
            const sectionId = entry.target.getAttribute('id');
            if (sectionId) {
              setActiveSection(sectionId);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0.1
      }
    );

    // Начинаем наблюдение за зарегистрированными секциями
    Object.values(sectionsRef.current).forEach(section => {
      if (section) {
        observerRef.current.observe(section);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Список секций для удобного рендеринга
  const sections = [
    { id: 'guide', label: 'Этапы поступления' },
    { id: 'career-choice', label: 'Выбор специальности' },
    { id: 'popular-directions', label: 'Популярные направления' },
    { id: 'faq', label: 'Частые вопросы' },
    { id: 'resources', label: 'Полезные ресурсы' }
  ];

  return (
    <div className="abiturient-page">
      <div className="container">
        <div className="abiturient-header">
          <h1>Путеводитель абитуриента</h1>
          <p className="subtitle">Всё, что нужно знать для успешного поступления в вузы сферы IT технологий.</p>
        </div>

        {/* Навигация по якорям */}
        <nav className={`abiturient-navigation ${isScrolled ? 'scrolled' : ''}`}>
          {sections.map(section => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`abiturient-nav-link ${activeSection === section.id ? 'active' : ''}`}
              onClick={(e) => handleNavClick(section.id, e)}
            >
              {section.label}
            </a>
          ))}
        </nav>

        {/* Секция с якорем */}
        <section 
          id="guide" 
          className="abiturient-section guide-steps"
          ref={(el) => registerSection('guide', el)}
        >
          <h2>Этапы поступления</h2>
          <div className="abiturient-guide-steps">
            <div className="abiturient-step-card">
              <div className="abiturient-step-number">1</div>
              <div className="abiturient-step-content">
                <h3>Выбор специальности</h3>
                <p>Проанализируйте направления подготовки, изучите детальные учебные планы и оцените перспективы карьерного роста и уровня доходов в будущем.</p>
              </div>
            </div>
            <div className="abiturient-step-card">
              <div className="abiturient-step-number">2</div>
              <div className="abiturient-step-content">
                <h3>Подготовка к ЕГЭ</h3>
                <p>Разработайте персональный план подготовки к обязательным экзаменам, используя только проверенные официальные ресурсы и качественные материалы.</p>
              </div>
            </div>
            <div className="abiturient-step-card">
              <div className="abiturient-step-number">3</div>
              <div className="abiturient-step-content">
                <h3>Подача документов</h3>
                <p>Сформируйте полный пакет документов и своевременно подайте заявления в выбранные университеты, внимательно соблюдая все дедлайны.</p>
              </div>
            </div>
            <div className="abiturient-step-card">
              <div className="abiturient-step-number">4</div>
              <div className="abiturient-step-content">
                <h3>Участие в конкурсе</h3>
                <p>Внимательно отслеживайте свои позиции в рейтингах абитуриентов, своевременно предоставляйте оригиналы документов и ожидайте заслуженного зачисления.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Секция выбора специальности с якорем */}
        <section 
          id="career-choice" 
          className="abiturient-section career-choice-section"
          ref={(el) => registerSection('career-choice', el)}
        >
          <h2>Как выбрать специальность в сфере IT</h2>
          <p className="section-intro">
            Чтобы найти свою нишу в мире технологий, последовательно пройдите несколько ключевых шагов - это поможет соотнести ваши личные интересы с возможностями в этой быстро развивающейся области.
          </p>

          <div className="choice-steps">
            <div className="choice-step">
              <div className="step-icon">🎯</div>
              <div className="step-info">
                <h3>Пройти тесты на профориентацию</h3>
                <p>Эти тесты помогут определить ваш тип личности, ценностные ориентации и склонности к различным видам деятельности. Это поможет выявить сильные стороны и наметить круг потенциально подходящих профессий, исходя из ваших сильных сторон и интересов.</p>
              </div>
            </div>

            <div className="choice-step">
              <div className="step-icon">💡</div>
              <div className="step-info">
                <h3>Понять, какая профессия ближе</h3>
                <p>Определите, какие аспекты IT вам наиболее интересны. Например, поклонникам нейросетей и искусственного интеллекта могут подойти такие направления, как Data Science и машинное обучение, где требуется глубокое понимание алгоритмов и статистики.</p>
              </div>
            </div>

            <div className="choice-step">
              <div className="step-icon">📊</div>
              <div className="step-info">
                <h3>Изучить требования нанимателей</h3>
                <p>Вакансии в цифровой сфере могут подразумевать разные форматы работы, задачи и навыки. Изучение требований к кандидатам на популярных порталах поиска работы поможет вам получить представление о том, какие навыки и знания востребованы в выбранной профессии.</p>
              </div>
            </div>

            <div className="choice-step">
              <div className="step-icon">🎓</div>
              <div className="step-info">
                <h3>Посетить вебинары и дни открытых дверей</h3>
                <p>Компании часто устраивают карьерные дни, вебинары и приглашают начинающих специалистов на хакатоны и форумы. Эти мероприятия предоставляют уникальную возможность ближе познакомиться не только с конкретной специализацией, но и с потенциальными работодателями.</p>
              </div>
            </div>

            <div className="choice-step">
              <div className="step-icon">📈</div>
              <div className="step-info">
                <h3>Учесть тренды рынка</h3>
                <p>Важно быть в курсе текущих трендов на рынке труда, включая спрос на определенные профессии, уровни зарплат и необходимые нанимателям технологии. Сервисы поиска вакансий и аналитики зарплат могут помочь вам понять карьерные перспективы в различных областях IT индустрии.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Секция популярных направлений с якорем */}
        <section 
          id="popular-directions" 
          className="abiturient-section popular-directions-section"
          ref={(el) => registerSection('popular-directions', el)}
        >
          <h2>Популярные направления в IT</h2>
          
          <div className="directions-grid">
            <div className="abiturient-direction-card">
              <h3>Разработка программного обеспечения</h3>
              <p>Разработчики ПО создают и обслуживают различные типы программного обеспечения, включая крупные операционные системы, мобильные приложения и веб-сайты. Эта область охватывает множество подспециальностей, таких как фронтенд-разработка, бэкенд-разработка и полностековая разработка.</p>
            </div>

            <div className="abiturient-direction-card">
              <h3>DevOps-инженер</h3>
              <p>Специалист в этой области автоматизирует процесс разработки и эксплуатации программного обеспечения, курирует все стадии разработки проекта и его развертывания. DevOps-инженеры контролируют соблюдение сроков и скорость работы команды разработчиков.</p>
            </div>

            <div className="abiturient-direction-card">
              <h3>Аналитика данных</h3>
              <p>Аналитики Big Data, которые умеют извлекать полезную информацию из огромных объемов данных, сегодня особенно востребованы. В этой сфере необходимы знания и владение языками программирования (такими как Python и R), навыки работы с базами данных.</p>
            </div>

            <div className="abiturient-direction-card">
              <h3>Инженер по машинному обучению</h3>
              <p>Специалист занимается разработкой и внедрением алгоритмов, позволяющих компьютерам обучаться на основе данных и принимать решения без явного программирования. Эта профессия объединяет знания в области программирования, математики и анализа данных.</p>
            </div>

            <div className="abiturient-direction-card">
              <h3>Специалист по кибербезопасности</h3>
              <p>Основные обязанности включают анализ потенциальных угроз, разработку и внедрение мер защиты, мониторинг систем на предмет уязвимостей и реагирование на инциденты безопасности.</p>
            </div>

            <div className="abiturient-direction-card">
              <h3>Специалист по UX/UI-дизайну</h3>
              <p>Дизайнеры пользовательского опыта (UX) и интерфейса (UI) занимаются созданием удобных и привлекательных интерфейсов для веб-сайтов и мобильных приложений. Они исследуют потребности пользователей, разрабатывают прототипы и тестируют интерфейсы.</p>
            </div>

            <div className="abiturient-direction-card">
              <h3>Специалист по облачным технологиям</h3>
              <p>С переходом многих компаний на облачные решения, специалисты по облачным технологиям становятся все более востребованными. Они занимаются проектированием, развертыванием и управлением облачными инфраструктурами и сервисами.</p>
            </div>
          </div>

          <div className="conclusion-note">
            <p>Ваш путь в мире технологий зависит от личных интересов, возможностей и целей. Важно учитывать, что каждая из этих областей требует определенных навыков и знаний, поэтому стоит инвестировать время в обучение и развитие в выбранной специальности.</p>
          </div>
        </section>

        {/* Секция FAQ с якорем */}
        <section 
          id="faq" 
          className="abiturient-section faq-section"
          ref={(el) => registerSection('faq', el)}
        >
          <h2>Частые вопросы</h2>
          <div className="abiturient-faq-grid">
            <div className="abiturient-faq-card">
              <h3>Какие экзамены нужно сдавать для поступления на IT-специальности?</h3>
              <p>Обычно требуется сдавать:</p>
              <ul>
                <li>Математику (профильный уровень)</li>
                <li>Информатику и ИКТ</li>
                <li>Русский язык</li>
                <li>Физику (для некоторых технических направлений)</li>
              </ul>
              <p><strong>Важно:</strong> Точный перечень экзаменов уточняйте на сайте выбранного вуза.</p>
            </div>
            <div className="abiturient-faq-card">
              <h3>Какие специальности на рынке цифровых технологий самые востребованные?</h3>
              <p>Наиболее востребованные направления:</p>
              <ul>
                <li>Разработка программного обеспечения</li>
                <li>Data Science и аналитика данных</li>
                <li>Кибербезопасность</li>
                <li>Искусственный интеллект и машинное обучение</li>
                <li>Облачные технологии</li>
              </ul>
            </div>
            <div className="abiturient-faq-card">
              <h3>Нужно ли уметь программировать перед поступлением?</h3>
              <p>Не обязательно, но желательно иметь базовые представления. Многие вузы проводят подготовительные курсы. Наличие начальных знаний поможет:</p>
              <ul>
                <li>Лучше понять специфику профессии</li>
                <li>Быстрее адаптироваться к учебной программе</li>
                <li>Определиться с направлением развития</li>
              </ul>
            </div>
            <div className="abiturient-faq-card">
              <h3>Какие перспективы трудоустройства после окончания вуза?</h3>
              <p>Выпускники IT-специальностей имеют отличные перспективы:</p>
              <ul>
                <li>Высокий спрос на рынке труда</li>
                <li>Конкурентные зарплаты</li>
                <li>Возможность удаленной работы</li>
                <li>Международные карьерные возможности</li>
                <li>Постоянное профессиональное развитие</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Секция ресурсов с якорем */}
        <section 
          id="resources" 
          className="abiturient-section additional-info"
          ref={(el) => registerSection('resources', el)}
        >
          <h2>Полезные ресурсы</h2>
          <div className="abiturient-info-card">
            <ul>
              <li>Официальный портал ЕГЭ - ege.edu.ru</li>
              <li>Сайты приемных комиссий вузов</li>
              <li>Открытые дни университетов</li>
              <li>Форумы и сообщества абитуриентов</li>
              <li>Профориентационные тесты</li>
              <li>Порталы с вакансиями (hh.ru, Habr Career)</li>
              <li>Онлайн-курсы по программированию</li>
              <li>IT-сообщества и хакатоны</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AbiturientPage;