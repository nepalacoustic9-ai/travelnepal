import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Trekking } from './pages/Trekking';
import { Tours } from './pages/Tours';
import { Destinations } from './pages/Destinations';
import { Spiritual } from './pages/Spiritual';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';

type Page = 'home' | 'about' | 'trekking' | 'tours' | 'destinations' | 'spiritual' | 'contact' | 'login' | 'signup' | 'dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'about':
        return <About />;
      case 'trekking':
        return <Trekking onNavigate={navigate} />;
      case 'tours':
        return <Tours onNavigate={navigate} />;
      case 'destinations':
        return <Destinations />;
      case 'spiritual':
        return <Spiritual onNavigate={navigate} />;
      case 'contact':
        return <Contact />;
      case 'login':
        return <Login onNavigate={navigate} />;
      case 'signup':
        return <Signup onNavigate={navigate} />;
      case 'dashboard':
        return <Dashboard onNavigate={navigate} />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-white">
        <Header onNavigate={navigate} currentPage={currentPage} />
        <main>
          {renderPage()}
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </AuthProvider>
  );
}

export default App;
