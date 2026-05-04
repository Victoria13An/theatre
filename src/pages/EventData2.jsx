import { useParams, Link } from 'react-router-dom';
import '../App.css';

const eventData = {
  2: {
    id: 2,
    title: 'Опера VS Оперетта',
    subtitle: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    mainImage: 'poster__image.png',
    orchestraImage: 'poster__image.png',
    orchestra: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    soloist: 'Анна Петрова (сопрано)',
    conductor: 'Михаил Соколов',
    artisticDirector: 'Алексей Степанов',
    description: `Уникальный музыкальный вечер, где встречаются две великие формы музыкального искусства - опера и оперетта. В программе: арии из популярных опер и оперетт, дуэты и ансамбли. Зрителей ждет захватывающее музыкальное путешествие от классики до легких и искрометных мелодий.`,
    price: '600–1200 руб.',
    program: {
      part1: [
        'Ария Кармен из оперы "Кармен" (Ж. Бизе)',
        'Дуэт из оперетты "Летучая мышь" (И. Штраус)',
        'Ария Ленского из оперы "Евгений Онегин" (П. Чайковский)',
        'Куплеты из оперетты "Сильва" (И. Кальман)'
      ],
      part2: [
        'Сцена из оперы "Травиата" (Д. Верди)',
        'Ария из оперетты "Весёлая вдова" (Ф. Легар)',
        'Финал оперы "Князь Игорь" (А. Бородин)',
        'Попурри из оперетт - "Оперетта-микс"'
      ]
    }
  }
};

const EventPage2 = () => {
  const { id } = useParams();
  const event = eventData[id];

  if (!event) {
    return <div className="not-found">Мероприятие не найдено</div>;
  }

  return (
    <div className="event-detail">
      <img 
        src={`/images/${event.mainImage}`} 
        alt={event.title} 
        className="event-detail-main-image" 
      />
      
      <h1>{event.title}</h1>
      <h3>{event.subtitle}</h3>
      
      <div className="event-info-block">
        <img 
          src={`/images/${event.orchestraImage}`} 
          alt="Оркестр" 
          className="orchestra-image" 
        />
        
        <p><strong>{event.orchestra}</strong></p>
        <p>Солистка – {event.soloist}</p>
        <p>Дирижёр – {event.conductor}</p>
        <p>Художественный руководитель – {event.artisticDirector}</p>
      </div>

      <div className="description">
        <p>{event.description}</p>
      </div>

      <div className="program">
        <h2>Программа концерта</h2>
        <div className="program-part">
          <h3>1 отделение</h3>
          <ul>
            {event.program.part1.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="program-part">
          <h3>2 отделение</h3>
          <ul>
            {event.program.part2.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ticket-info">
        <div className="price">Стоимость билетов: {event.price}</div>
        <button className="btn-large">Заказать билет</button>
      </div>

      <Link to="/" className="back-link">← Назад к афише</Link>
    </div>
  );
};

export default EventPage2;