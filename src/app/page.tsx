import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import About from "@/components/About";
import Plans from "@/components/Plans";
import Trainers from "@/components/Trainers";
import Schedule from "@/components/Schedule";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import BMICalculator from "@/components/BMICalculator";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Benefits />
        <About />
        <Plans />
        <Trainers />
        <Schedule />
        <Gallery />
        <Testimonials />
        <BMICalculator />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppBubble />
    </>
  );
}
