import { Outlet, useNavigation } from 'react-router';
import './App.css';
import Footer from './components/footer/Footer';
import Header from './components/Header';

function App() {
  const status = useNavigation();

  return (
    <>
      <Header />
      {status.state === 'loading' ? (
        <div className="flex items-center justify-center min-h-175">
          <span className="text-4xl font-semibold text-primary dark:text-light">
            Loading...
          </span>
        </div>
      ) : (
        <Outlet />
      )}
      <Footer />
    </>
  );
}

export default App;
