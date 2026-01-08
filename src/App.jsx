import { ThemeProvider } from './ThemeContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Service from './components/Service';
import TechStack from './components/TechStack';
import Work from './components/Work';
import Testimonial from './components/Testimonial';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StarsCanvas from './components/Stars';

function App() {
    return (
        <ThemeProvider>
            {/* HOME */}
            <section id="home" className="relative w-screen h-screen z-10">
                <Home />
                <StarsCanvas />
            </section>

            <div className="relative z-0 body">
                <Navbar />

                <section id="about">
                    <About />
                </section>

                <section id="techstack">
                    <TechStack />
                </section>

                <section id="service">
                    <Service />
                </section>

                <section id="work">
                    <Work />
                </section>

                {/* <div className="relative mt-24 pb-28"><Testimonial /></div> */}

                <section id="contact" className="contact mb-80">
                    <Contact />
                </section>
            </div>

            <Footer />
        </ThemeProvider>
    );
}

export default App;