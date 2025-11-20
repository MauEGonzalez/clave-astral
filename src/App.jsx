import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import QuienSoy from './pages/QuienSoy/QuienSoy';
import Contacto from './pages/Contacto/Contacto';

function App() {
  return (
    <BrowserRouter>
      {/* El Navbar y Footer están fuera de <Routes> para que se muestren en TODAS las páginas */}
      <Navbar />
      
      <main>
        <Routes>
          {/* Rutas de nuestras 3 páginas */}
          <Route path="/" element={<Home />} />
          <Route path="/quien-soy" element={<QuienSoy />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>
      
      <Footer />
    </BrowserRouter>
  );
}

export default App;