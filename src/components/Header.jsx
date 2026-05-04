import { Link } from 'react-router-dom';
import '../App.css';

const Header = ({ user, onLogout }) => {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/">
          <img src="images/slider__main-image.png" alt="Логотип" className="logo-img" />
          <span>🎵 Афиша</span>
        </Link>
      </div>
      <nav>
        <Link to="/">Афиша</Link>
        <Link to="/contacts">Контакты</Link>
        {user ? (
          <div className="user-menu">
            <span>👤 {user.name}</span>
            <button onClick={onLogout} className="logout-link">Выйти</button>
          </div>
        ) : (
          <Link to="/auth">Вход / Регистрация</Link>
        )}
      </nav>
    </header>
  );
};

export default Header;