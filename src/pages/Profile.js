import React from 'react';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Вихід: очищуємо статус авторизації та перенаправляємо
    localStorage.setItem("isAuthenticated", "false");
    navigate("/");
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🛡️ Аналітичний Щит. Конфіденційний Протокол Доступу (CAP)</h1>
      <p style={{ marginTop: '20px', fontSize: '20px', color: '#dc3545' }}>
        **Ідентифікація: Admin**. Доступ до рівня **C-4** надано.
      </p>
      <p style={{ marginTop: '15px' }}>
        Цей розділ містить важливу інформацію про **вектори атак нульового дня (Zero-Day)**, які були зафіксовані протягом останньої доби. Інформація зашифрована 256-бітним ключем і доступна лише після успішної аутентифікації.
      </p>
      
      <h2 style={{ marginTop: '30px', color: '#333' }}>Основні Метрики Загрози (24 години):</h2>
      <ul style={{ paddingLeft: '20px', marginTop: '10px', listStyleType: 'square', lineHeight: '1.6' }}>
        <li>**Фішинг:** 87 спроб (рівень: Високий).</li>
        <li>**DDoS:** 0 активних атак (рівень: Низький).</li>
        <li>**Внутрішні вразливості:** Зафіксовано 2 критичні прогалини в конфігурації сервера (статус: Виправлення в процесі).</li>
        <li>**Географічні ризики:** Активність з підозрілих IP-адрес зросла на 45%.</li>
      </ul>
      
      <p style={{ marginTop: '30px', fontSize: '14px', fontStyle: 'italic' }}>
        *Сторінка захищена компонентом `ProtectedRoute`, і її вміст не може бути переглянутий без перевірки статусу `isAuthenticated` у локальному сховищі.*
      </p>
      
      <button onClick={handleLogout} style={{ padding: '10px 20px', marginTop: '30px', background: '#dc3545', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '5px' }}>
        Вийти з конфіденційного розділу
      </button>
    </div>
  );
}

export default Profile;