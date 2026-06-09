import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { InteractiveCanvas } from './components/InteractiveCanvas';

function App() {
  return (
    <div className="app-container">
      {/* The physical interactive canvas background */}
      <InteractiveCanvas />
      
      {/* Content overlay */}
      <Navbar />
      
      <main className="content-wrapper">
        <Hero />
        <Experience />
        <Projects />
      </main>
      
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            © {new Date().getFullYear()} Jorge Pichulman. Diseñado con <span>♥</span> para la web interactiva.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
