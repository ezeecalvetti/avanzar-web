import './App.css';
import Inicio from './pages/Inicio';
import Navbar from './components/Navbar';
import Comentarios from './pages/Comentarios';
import Contacto from './pages/Contacto';
import Equipo from './pages/Equipo';
import Servicios from './pages/Servicios';
import Footer from './components/Footer';
function App() {
  return (
    <div>
      <Navbar />


      <section id="inicio">
        <Inicio />

      </section>


      <section id="equipo">
        <Equipo />
      </section>


      <section id="servicios" >
        <Servicios />
      </section>


      <section id="comentarios" >
        <Comentarios />
      </section>


      <section id="contacto">
        <Contacto />
      </section>
      <Footer />
    </div>
  );
}

export default App;

