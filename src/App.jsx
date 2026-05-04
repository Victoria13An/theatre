import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import EventDetailPage from './pages/EventDetailPage';
import ContactsPage from './pages/ContactsPage';
import AuthPage from './pages/AuthPage';
import PrivateRoute from './components/PrivateRoute';
import { isAuthenticated, getCurrentUser, logout } from './auth';
import './App.css'; 

function App() {
  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setAuth(isAuthenticated());
    setUser(getCurrentUser());
  }, []);

  const handleLoginSuccess = (userData) => {
    setAuth(true);
    setUser(userData);
  };

  const handleLogout = () => {
    logout();
    setAuth(false);
    setUser(null);
  };

  return (
    <BrowserRouter>
      <div className="app"> 
        <Header user={user} onLogout={handleLogout} />
        <main className="main-content">  
          <Routes>
            <Route path="/auth" element={<AuthPage onLoginSuccess={handleLoginSuccess} />} />
            
            <Route path="/" element={
              <PrivateRoute>
                <HomePage />
              </PrivateRoute>
            } />
            
            <Route path="/event/:id" element={
              <PrivateRoute>
                <EventDetailPage />
              </PrivateRoute>
            } />
            
            <Route path="/contacts" element={
              <PrivateRoute>
                <ContactsPage />
              </PrivateRoute>
            } />
            
            <Route path="*" element={
              <PrivateRoute>
                <HomePage />
              </PrivateRoute>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;