import EventCard from '../components/EventCard';
import '../App.css';

const events = [
  {
    id: 1,
    title: 'Антонио Вивальди. Времена года',
    subtitle: 'Посвящение Фрэнку Синатре',
    image: 'slider__main-image.png',    
    genres: ['Джаз'],
    time: '19:00',
    age: '6+',
    price: '700–1900 руб.'
  },
  {
    id: 2,
    title: 'Опера VS Оперетта',
    subtitle: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    image: 'poster__image.png',     
    genres: ['Классика'],
    time: '17:00',
    age: '7+',
    price: '600-1200 руб.'
  },
  {
    id: 3,
    title: 'Опера VS Оперетта',
    subtitle: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    image: 'poster__image.png',    
    genres: ['Классика'],
    time: '17:00',
    age: '7+',
    price: '600-1200 руб.'
  },
  {
    id: 4,
    title: 'Опера VS Оперетта',
    subtitle: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    image: 'poster__image.png', 
    genres: ['Классика'],
    time: '17:00',
    age: '7+',
    price: '600-1200 руб.'
  }
];

const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Афиша</h1>
      <div className="events-grid">
        {events.map(event => (
          <EventCard key={event.id} {...event} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;