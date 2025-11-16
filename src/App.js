import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Компоненти
import Navigation from './components/Navigation';
import ProtectedRoute from './components/ProtectedRoute';

// Сторінки
import Home from './pages/Home';
import News from './pages/News';
import Login from './pages/Login';
import Profile from './pages/Profile';
import TodoAppPage from './pages/TodoAppPage'; // Планувальник Завдань

function App() {
  return (
    <div className="main-app">
      <Navigation />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/login" element={<Login />} />
        <Route path="/todos" element={<TodoAppPage />} />
        
        {/* ЗАХИЩЕНИЙ МАРШРУТ */}
        <Route 
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </div>
  );
}

export default App