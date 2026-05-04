import { useParams, Link } from 'react-router-dom';
import '../App.css';

const eventData = {
  1: {
    title: 'Антонио Вивальди. Времена года',
    subtitle: 'Посвящение Фрэнку Синатре',
    mainImage: 'slider__main-image.png',
    orchestraImage: 'poster__image.png',
    orchestra: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    soloist: 'Надежда Троицкая (скрипка)',
    conductor: 'Илья Филькенштейн',
    artisticDirector: 'Алексей Степанов',
    description: `Музыка Вивальди на века!!! Бессмертные "Времена года" в исполнении лучших музыкантов Санкт-Петербурга.`,
    price: '700–1900 руб.',
    genres: ['Джаз'],
    time: '19:00',
    age: '6+',
    program: {
      part1: ['Увертюра', 'Концерт для скрипки с оркестром', 'Ария Вивальди'],
      part2: ['Времена года. Весна', 'Времена года. Лето', 'Времена года. Осень', 'Времена года. Зима']
    }
  },
  2: {
    title: 'Опера VS Оперетта',
    subtitle: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    mainImage: 'poster__image.png',
    orchestraImage: 'poster__image.png',
    orchestra: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    soloist: 'Анна Петрова (сопрано)',
    conductor: 'Михаил Соколов',
    artisticDirector: 'Алексей Степанов',
    description: `Уникальный музыкальный вечер, где встречаются две великие формы музыкального искусства - опера и оперетта. В программе: арии из популярных опер и оперетт, дуэты и ансамбли.`,
    price: '600–1200 руб.',
    genres: ['Классика'],
    time: '17:00',
    age: '7+',
    program: {
      part1: [
        'Ария Кармен из оперы "Кармен" (Ж. Бизе)',
        'Дуэт из оперетты "Летучая мышь" (И. Штраус)',
        'Ария Ленского из оперы "Евгений Онегин" (П. Чайковский)'
      ],
      part2: [
        'Сцена из оперы "Травиата" (Д. Верди)',
        'Ария из оперетты "Весёлая вдова" (Ф. Легар)',
        'Финал оперы "Князь Игорь" (А. Бородин)'
      ]
    }
  },
  3: {
    title: 'Опера VS Оперетта',
    subtitle: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    mainImage: 'poster__image.png',
    orchestraImage: 'poster__image.png',
    orchestra: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    soloist: 'Елена Волкова (сопрано), Дмитрий Новиков (тенор)',
    conductor: 'Павел Воробьев',
    artisticDirector: 'Алексей Степанов',
    description: `Второй вечер из цикла "Опера VS Оперетта". Невероятное сочетание высокой оперной классики и искрометной оперетты.`,
    price: '600–1200 руб.',
    genres: ['Классика'],
    time: '17:00',
    age: '7+',
    program: {
      part1: [
        'Увертюра из оперетты "Цыганский барон" (И. Штраус)',
        'Ария Мими из оперы "Богема" (Д. Пуччини)',
        'Дуэт из оперетты "Марица" (И. Кальман)'
      ],
      part2: [
        'Хор из оперы "Набукко" (Д. Верди)',
        'Песня Квазимодо из оперетты "Собор Парижской Богоматери"',
        'Сцена из оперы "Свадьба Фигаро" (В.А. Моцарт)'
      ]
    }
  },
  4: {
    title: 'Опера VS Оперетта',
    subtitle: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    mainImage: 'poster__image.png',
    orchestraImage: 'poster__image.png',
    orchestra: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    soloist: 'Мария Иванова (меццо-сопрано), Александр Кузнецов (баритон)',
    conductor: 'Илья Филькенштейн',
    artisticDirector: 'Алексей Степанов',
    description: `Заключительный концерт цикла "Опера VS Оперетта". Гала-концерт с участием звезд оперной сцены.`,
    price: '600–1200 руб.',
    genres: ['Классика'],
    time: '17:00',
    age: '7+',
    program: {
      part1: [
        'Торжественная увертюра',
        'Ария из оперы "Садко" (Н. Римский-Корсаков)',
        'Дуэт из оперетты "Сильва" (И. Кальман)'
      ],
      part2: [
        'Попурри из оперетт И. Штрауса',
        'Ария из оперы "Иоланта" (П. Чайковский)',
        'Финал оперетты "Летучая мышь"'
      ]
    }
  }
};

const EventDetailPage = () => {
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
      {event.subtitle && <h3>{event.subtitle}</h3>}
      
      <div className="event-meta-detail">
        {event.genres && event.genres.map(g => (
          <span key={g} className="genre">{g}</span>
        ))}
        {event.time && <span className="time">🕐 {event.time}</span>}
        {event.age && <span className="age">{event.age}</span>}
      </div>
      
      <div className="event-info-block">
        <img 
          src={`/images/${event.orchestraImage}`} 
          alt="Оркестр" 
          className="orchestra-image" 
        />
        
        <p><strong>{event.orchestra}</strong></p>
        <p>Солист(ка) – {event.soloist}</p>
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

export default EventDetailPage;