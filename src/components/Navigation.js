import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  const navStyle = {
    padding: '15px 30px',
    display: 'flex',
    gap: '25px',
    backgroundColor: '#3b8fddff',
    borderBottom: '2px solid #00c49a',
  };
  const linkStyle = {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 'bold',
  }

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>Головний Щит</Link>
      <Link to="/todos" style={linkStyle}>Планувальник Захисту</Link>
      <Link to="/news" style={linkStyle}>Журнал Сповіщень</Link>
      <Link to="/profile" style={linkStyle}>Конфіденційний Розділ</Link>
    </nav>
  );
}

export default Navigation;