import Hero from '../components/Hero';
import About from '../components/About';
import ServicesOverview from '../components/ServicesOverview';
import Industries from '../components/Industries';
import WhyUs from '../components/WhyUs';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ServicesOverview />
      <Industries />
      <WhyUs />
      <Contact />
    </>
  );
}
