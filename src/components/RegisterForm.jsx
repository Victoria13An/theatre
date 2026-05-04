import { useState } from 'react';
import { register, validatePassword } from '../auth';
import '../App.css';

const Register = ({ onRegisterSuccess }) => {
  const [name, setName] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Дополнительная проверка перед отправкой
    if (!validatePassword(password)) {
      setError('Пароль должен содержать минимум 6 символов из английских букв и цифр');
      return;
    }
    
    const result = register(name, login, password);
    if (result.success) {
      onRegisterSuccess();
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="auth-form">
      <h2>Регистрация</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Логин"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Пароль (мин. 6 символов, англ. буквы и цифры)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <small className="password-hint">
          Пароль должен содержать минимум 6 символов
        </small>
        <button type="submit">Зарегистрироваться</button>
      </form>
    </div>
  );
};

export default Register;