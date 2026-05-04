import { Link } from 'react-router-dom';
import '../App.css';

const EventCard = ({ id, title, subtitle, genres, time, age, price, image }) => {
  return (
    <div className="event-card">
      {image && (
        <img 
          src={`/images/${image}`} 
          alt={title} 
          className="event-image" 
        />
      )}
      <div className="event-info">
        <h3>{title}</h3>
        {subtitle && <p className="subtitle">{subtitle}</p>}
        <div className="event-meta">
          {genres && genres.map(g => <span key={g} className="genre">{g}</span>)}
          {time && <span className="time">🕐 {time}</span>}
          {age && <span className="age">{age}</span>}
        </div>
        {price && <div className="price">{price}</div>}
        <Link to={`/event/${id}`} className="btn">Заказать билет</Link>
      </div>
    </div>
  );
};

export default EventCard;