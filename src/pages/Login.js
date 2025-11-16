import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Перевірка: Admin / 12345
    if (username === "Admin" && password === "12345") {
      localStorage.setItem("isAuthenticated", "true"); 
      setError("");
      navigate("/profile"); 
    } else {
      localStorage.setItem("isAuthenticated", "false");
      setError("Ім'я користувача або пароль введені не вірно"); // Текст помилки згідно з завданням
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '400px', margin: '0 auto', border: '1px solid #ccc', marginTop: '50px', borderRadius: '8px', backgroundColor: '#fff' }}>
      <h2>🔑 Вхід до Системи Безпеки</h2>
      <p style={{marginBottom: '15px', color: '#666', fontSize: '14px'}}>
        Для доступу використовуйте: **Admin** / **12345**.
      </p>
      <form onSubmit={handleSubmit}>
        <div style={{ margin: '15px 0' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Ім'я користувача (Username):</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc' }}
          />
        </div>
        <div style={{ margin: '15px 0' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Пароль (Password):</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc' }}
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#00c49a', color: '#fff', border: 'none', cursor: 'pointer', marginTop: '10px', borderRadius: '4px' }}>
          Авторизація
        </button>
      </form>
      
      {error && <p style={{ color: 'red', marginTop: '15px', textAlign: 'center' }}>{error}</p>}
    </div>
  );
}

export default Login;