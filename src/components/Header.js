import React from "react";

const Header = () => {
  const headerStyle = {
    padding: "20px 0",
    lineHeight: "2em",
  };

  return (
    <header style={headerStyle}>
      <h1 style={{ fontSize: "28px", marginBottom: "15px", color: '#333' }}>
        🛡️ Система Управління Безпекою
      </h1>
      <p style={{ fontSize: "18px", color: '#555' }}>
        Плануйте та контролюйте завдання, пов'язані з кіберзахистом.
      </p>
    </header>
  );
};

export default Header;