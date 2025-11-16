import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  // Визначення "фейкових" метрик для Головного Щита
  const currentRiskLevel = "ПОМІРНИЙ (ЖОВТИЙ)";
  const activeThreats = 3;
  const lastIncident = "24 години тому (DDoS на DNS)";

  const styleCard = {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    marginBottom: '20px',
  };

  const styleRisk = {
    color: currentRiskLevel.includes('ЖОВТИЙ') ? '#ffc107' : '#dc3545',
    fontWeight: 'bold',
  };

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>💻 Головний Щит: Панель Управління Кіберзахистом</h1>
      <p style={{ marginTop: '20px', fontSize: '18px' }}>
        Цей інтерфейс, розроблений на **React**, слугує центральною точкою моніторингу та контролю всіх операцій інформаційної безпеки.
      </p>
      
      <div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Картка 1: Рівень Ризику */}
        <div style={styleCard}>
          <h2 style={{ fontSize: '20px', marginBottom: '10px', color: '#333' }}>Поточний Рівень Загрози</h2>
          <p style={{ fontSize: '24px', ...styleRisk }}>{currentRiskLevel}</p>
          <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
            В системі зафіксовано **{activeThreats} активні підозрілі сесії**, що потребують негайного реагування.
          </p>
        </div>

        {/* Картка 2: Системний Статус */}
        <div style={styleCard}>
          <h2 style={{ fontSize: '20px', marginBottom: '10px', color: '#333' }}>Останній Інцидент (SIR)</h2>
          <p style={{ fontSize: '24px', color: '#007bff', fontWeight: 'bold' }}>{lastIncident}</p>
          <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
            Проведено патчінг і посилення захисту DNS-серверів. Система функціонує в штатному режимі.
          </p>
        </div>
      </div>

      <h2 style={{ marginTop: '30px', color: '#333' }}>⚙️ Ключові Системні Модулі:</h2>
      <ul style={{ paddingLeft: '20px', marginTop: '15px', lineHeight: '2.4' }}>
        <li>
          <span style={{fontWeight: 'bold', color: '#038203'}}>Центр Реагування на Інциденти (IRP):</span> Керування щоденними завданнями з безпеки, пріоритезація та призначення виконавців. 
          (<Link to="/todos" style={{color: '#007bff', textDecoration: 'none'}}>Перейти до Планувальника Захисту</Link>)
        </li>
        <li>
          <span style={{fontWeight: 'bold', color: '#038203'}}>Система Журналювання Подій (SIEM Log):</span> Деталізовані звіти про всі зафіксовані системні події, спроби входу та відхилені атаки. 
          (<Link to="/news" style={{color: '#007bff', textDecoration: 'none'}}>Перейти до Журналу Сповіщень</Link>)
        </li>
        <li>
          <span style={{fontWeight: 'bold', color: '#dc3545'}}>Аналітичний Щит (CAP):</span> Конфіденційний розділ із критичними метриками загроз нульового дня та вразливостей. Доступ обмежений! 
          (<Link to="/profile" style={{color: '#dc3545', textDecoration: 'none'}}>Перейти до Конфіденційного Розділу</Link>)
        </li>
      </ul>

      <p style={{ marginTop: '30px', fontSize: '16px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
        Використовуйте **Аутентифікацію** для входу до захищених розділів системи. Пам'ятайте: **Admin / 12345**.
      </p>
    </div>
  );
}

export default Home;