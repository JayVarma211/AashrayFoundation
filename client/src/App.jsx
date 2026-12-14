import './styles/global.css';
import './styles/responsive.css';
import { BrowserRouter, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import JoinProject from './components/Common/JoinProject';
import Footer from './components/Footer/Footer';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/Common/ScrollToTop';

function Shell() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />
      {!isAdmin ? <Navbar /> : null}
      <AppRoutes />
      {!isAdmin ? <JoinProject /> : null}
      {!isAdmin ? <Footer /> : null}
    </>
  );
}

function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Shell />
    </BrowserRouter>
  );
}

export default App;
