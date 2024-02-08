import Home from 'pages/Home/Home';
import AppRoutes from 'routes/AppRoutes';
import Footer from 'components/Footer/Footer';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import ScrollToTop from 'components/ScrollToTop/ScrollToTop';
import Navbar from './components/Navbar/Navbar';

const App = () => (
  <div>
    <Navbar />
    <AppRoutes />
    <Footer />
  </div>
);

export default App;
