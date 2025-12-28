import Hero from "../components/home/Hero";
import TrustBadges from "../components/home/TrustBadges";
import Categories from "../components/home/Categories";
import About from "../components/home/About";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";
import ContactForm from "../components/home/ContactForm";

export default function Home() {
  // Home now strictly acts as a layout container
  // All state has been moved to respective components

  return (
    <div className="font-sans text-gray-800">
      <Hero />
      <TrustBadges />
      <Categories />
      <About />
      <Testimonials />
      <Newsletter />
      <ContactForm />
    </div>
  );
}
