import React from 'react';
import './Header.css'; // ✅ .css normal

const Header: React.FC = () => {
  return (
    <header className="header"> {/* ✅ Classe normal */}
      <div className="header-content"> {/* ✅ Classe normal */}
        <h1 className="app-title">CineFlow</h1> {/* ✅ Classe normal */}
        <p className="app-subtitle">Filmes em cartaz</p> {/* ✅ Classe normal */}
      </div>
    </header>
  );
};

export default Header;