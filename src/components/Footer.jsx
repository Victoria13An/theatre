import { Link } from 'react-router-dom';
import '../App.css'; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-nav">
        <h4>Сайт концертно-экскурсионных программ</h4>
        <div className="footer-links">
          <div>
            <strong>Мероприятия</strong>
            <Link to="/">Экскурсии</Link>
            <Link to="/">Концерты</Link>
            <Link to="/">Афиша</Link>
          </div>
          <div>
            <strong>Контакты</strong>
            <p><a href="mailto:text@mail.ru">text@mail.ru</a></p>
            <p>(812) 123-45-67</p>
          </div>
        </div>
      </div>
      <div className="copyright">
        © Сайт концертно-экскурсионных программ
      </div>
    </footer>
  );
};

export default Footer;