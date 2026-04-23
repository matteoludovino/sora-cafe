import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import Menu from '@/components/sections/Menu';
import About from '@/components/sections/About';
import Testimonials from '@/components/sections/Testimonials';
import Footer from '@/components/sections/Footer';
import CartDrawer from '@/components/CartDrawer';
import CustomCursor from '@/components/CustomCursor';

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <About />
        <Testimonials />
        <Footer />
      </main>
      <CartDrawer />
    </>
  );
}
