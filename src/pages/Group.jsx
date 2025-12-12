import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import bd from '../Data/bd.json';
import './Group.css'

function Group() {
  const { groupId } = useParams();
  const [groupData, setGroupData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = Object.values(bd).find(item => 
      item.link === `/group/${groupId}`
    );
    setGroupData(data);
    setLoading(false);
  }, [groupId]);

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  if (!groupData) {
    return <div className="error">Направление не найдено</div>;
  }

  const { details } = groupData;

  return (
    <div className="group-detail">
      <div className="container">
        <h1 className="group-title">{groupData.group} - {details.name}</h1>
        <p className="group-description">{details.description}</p>
        
        <div className="group-content">
          <section className="directions-section">
            <h2>Направления подготовки</h2>
            {details.directions.map((direction, index) => (
              <div key={index} className="direction-card">
                <h3>{direction.code} - {direction.name}</h3>
                <p>{direction.description}</p>
                
                <div className="education-info">
                  <h4>Паспорт направления:</h4>
                  <div className="passport-info">
                    <p><strong>Уровень:</strong> {direction.education_info.level}</p>
                    <p><strong>Срок обучения:</strong></p>
                    <ul>
                      <li>Очная форма: {direction.education_info.duration.full_time}</li>
                      <li>Очно-заочная форма: {direction.education_info.duration.part_time}</li>
                      <li>Заочная форма: {direction.education_info.duration.correspondence}</li>
                    </ul>
                    <p><strong>Средний суммарный балл ЕГЭ:</strong> {direction.education_info.average_score}</p>
                    <p><strong>Предметы ЕГЭ:</strong> {direction.education_info.subjects}</p>
                  </div>
                  
                  <h4>Приобретаемые навыки:</h4>
                  <ul>
                    {direction.skills.map((skill, idx) => (
                      <li key={idx}>{skill}</li>
                    ))}
                  </ul>
                  
                  {direction.programming_languages && (
                    <>
                      <h4>Языки программирования:</h4>
                      <div className="programming-languages">
                        {direction.programming_languages.map((language, idx) => (
                          <span key={idx} className="language-tag">{language}</span>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="career-info">
                  <h4>Карьерные возможности:</h4>
                  <ul>
                    {direction.career_opportunities.map((opportunity, idx) => (
                      <li key={idx}>{opportunity}</li>
                    ))}
                  </ul>
                </div>

                <div className="employers-info">
                  <h4>На каких предприятиях востребованы выпускники:</h4>
                  <ul>
                    {direction.employers.map((employer, idx) => (
                      <li key={idx}>{employer}</li>
                    ))}
                  </ul>
                </div>

                <div className="prospects-info">
                  <h4>Перспективы развития:</h4>
                  <p>{direction.prospects}</p>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}

export default Group;