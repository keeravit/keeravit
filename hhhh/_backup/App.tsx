import React, { useState, useEffect } from 'react';
import { dbService } from './dbService';
import { User, Role, AppView } from './types';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import BookCatalog from './pages/BookCatalog';
import History from './pages/History';
import AdminPanel from './pages/AdminPanel';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<AppView>('LOGIN');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        dbService.init();
        const savedUser = localStorage.getItem('current_user');
        if (savedUser) {
          const user = JSON.parse(savedUser);
          if (user && user.id) {
            setCurrentUser(user);
            setCurrentView('HOME');
          }
        }
      } catch (error) {
        console.error("Initialization failed:", error);
        localStorage.removeItem('current_user');
      } finally {
        // ให้เวลาเล็กน้อยเพื่อความนุ่มนวลในการโหลด
        setTimeout(() => setIsInitialized(true), 500);
      }
    };
    init();
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('current_user', JSON.stringify(user));
    setCurrentView('HOME');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('current_user');
    setCurrentView('LOGIN');
  };

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-bold animate-pulse uppercase tracking-widest text-xs">กำลังเตรียมระบบ...</p>
        </div>
      </div>
    );
  }

  const renderView = () => {
    if (!currentUser) {
      if (currentView === 'REGISTER') return <Register onBack={() => setCurrentView('LOGIN')} />;
      return <Login onLogin={handleLogin} onGoToRegister={() => setCurrentView('REGISTER')} />;
    }

    switch (currentView) {
      case 'HOME': return <Home user={currentUser} onViewChange={setCurrentView} />;
      case 'BOOKS': return <BookCatalog user={currentUser} />;
      case 'HISTORY': return <History user={currentUser} />;
      case 'ADMIN_USERS': 
      case 'ADMIN_BOOKS':
      case 'ADMIN_BORROWED':
        return <AdminPanel view={currentView} onViewChange={setCurrentView} />;
      default: return <Home user={currentUser} onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-['Sarabun']">
      {currentUser && (
        <Navbar 
          user={currentUser} 
          currentView={currentView} 
          onViewChange={setCurrentView} 
          onLogout={handleLogout} 
        />
      )}
      <main className={`flex-1 ${currentUser ? 'pb-24 pt-4' : 'flex items-center justify-center py-10'}`}>
        <div className="container mx-auto max-w-md px-4 h-full">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;