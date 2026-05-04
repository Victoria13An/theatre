import { useParams, Link } from 'react-router-dom';
import '../App.css';

const eventData = {
  3: {
    id: 3,
    title: 'Опера VS Оперетта',
    subtitle: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    mainImage: 'poster__image.png',
    orchestraImage: 'poster__image.png',
    orchestra: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    soloist: 'Елена Волкова (сопрано), Дмитрий Новиков (тенор)',
    conductor: 'Павел Воробьев',
    artisticDirector: 'Алексей Степанов',
    description: `Второй вечер из цикла "Опера VS Оперетта". Невероятное сочетание высокой оперной классики и искрометной оперетты. В программе - лучшие арии и дуэты из мирового репертуара. Исполнители - ведущие солисты Санкт-Петербургских театров.`,
    price: '600–1200 руб.',
    program: {
      part1: [
        'Увертюра из оперетты "Цыганский барон" (И. Штраус)',
        'Ария Мими из оперы "Богема" (Д. Пуччини)',
        'Дуэт из оперетты "Марица" (И. Кальман)',
        'Ария Герцога из оперы "Риголетто" (Д. Верди)'
      ],
      part2: [
        'Хор из оперы "Набукко" (Д. Верди)',
        'Песня Квазимодо из оперетты "Собор Парижской Богоматери"',
        'Сцена из оперы "Свадьба Фигаро" (В.А. Моцарт)',
        'Финальный номер из оперетты "Принцесса цирка"'
      ]
    }
  }
};

const EventPage3 = () => {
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

export default EventPage3;