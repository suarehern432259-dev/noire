import Hero from '@/components/Hero';
import Maison from '@/components/Maison';
import Marquee from '@/components/Marquee';
import Collection from '@/components/Collection';
import Process from '@/components/Process';
import Atelier from '@/components/Atelier';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="maison">
        <Maison />
      </section>
      <Marquee />
      <section id="collection">
        <Collection />
      </section>
      <section id="processus">
        <Process />
      </section>
      <section id="atelier">
        <Atelier />
      </section>
      <Footer />
    </main>
  );
}
