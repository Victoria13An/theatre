import { useParams, Link } from 'react-router-dom';
import '../App.css';

const eventData = {
  4: {
    id: 4,
    title: 'Опера VS Оперетта',
    subtitle: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    mainImage: 'poster__image.png',
    orchestraImage: 'poster__image.png',
    orchestra: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    soloist: 'Мария Иванова (меццо-сопрано), Александр Кузнецов (баритон)',
    conductor: 'Илья Филькенштейн',
    artisticDirector: 'Алексей Степанов',
    description: `Заключительный концерт цикла "Опера VS Оперетта". Гала-концерт с участием звезд оперной сцены. В программе собраны самые яркие и любимые публикой номера из предыдущих вечеров, а также премьерные постановки. Праздничный вечер с сюрпризами для зрителей.`,
    price: '600–1200 руб.',
    program: {
      part1: [
        'Торжественная увертюра',
        'Ария из оперы "Садко" (Н. Римский-Корсаков)',
        'Дуэт из оперетты "Сильва" (И. Кальман)',
        'Сцена из оперы "Пиковая дама" (П. Чайковский)'
      ],
      part2: [
        'Попурри из оперетт И. Штрауса',
        'Ария из оперы "Иоланта" (П. Чайковский)',
        'Финал оперетты "Летучая мышь"',
        'Финальный гала-концерт - "Опера VS Оперетта"'
      ]
    }
  }
};

const EventPage4 = () => {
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
        <p>Солисты – {event.soloist}</p>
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

export default EventPage4;