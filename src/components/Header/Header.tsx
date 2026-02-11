import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Header.css';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left" onClick={() => navigate('/')}>
          <img src="/theater.svg" alt="CineFlow" className="header-logo" />
          <h1 className="app-title">CineFlow</h1>
        </div>
        
        <div className="header-right">
          <p className="app-subtitle">Filmes em cartaz</p>
          
          {user && (
            <div className="user-menu">
              <button 
                className="user-button"
                onClick={() => setShowMenu(!showMenu)}
              >
                <span className="user-avatar">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} />
                  ) : (
                    <span className="avatar-placeholder">
                      {user.name.charAt(0)}
                    </span>
                  )}
                </span>
                <span className="user-name">{user.name}</span>
              </button>
              
              {showMenu && (
                <div className="user-dropdown">
                  <div className="user-info">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                  <hr />
                  <button onClick={handleLogout} className="logout-button">
                    Sair
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;