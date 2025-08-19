import { RevealOnScroll } from "../RevealOnScroll";
import snowImage from '../../assets/snow.jpg';  

export const Home = () => {
  return (
  <section
  id="home"
  className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-700"
>
  <RevealOnScroll>
    <div className="z-10 px-6 md:px-12">
      <div className="flex flex-col md:flex-row items-center text-center md:text-left gap-4">
        {/* Text Section */}
        <div className="max-w-2xl">
         <h1 className="text-5xl md:text-7xl font-bold mb-6
  bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-200
  bg-clip-text text-transparent leading-tight drop-shadow-lg">
  Welcome to Astro
</h1>

<p className="text-yellow-100 text-lg mb-8 drop-shadow-md">
  Welcome to Astro Astrology Consulting—where ancient wisdom meets modern insight.
  With years of experience in Vedic astrology, numerology, and horoscope reading, I help individuals gain clarity and confidence in their personal and professional lives.
  Whether you're seeking answers about love, career, health, or destiny, you're in the right place.
  Book a personalized consultation today and take the first step toward understanding your stars.
</p>
        </div>
      </div>

      <div className="flex justify-center md:justify-start space-x-4 mt-6">
        <a
          href="#about"
          className="bg-yellow-400 text-orange-900 py-3 px-6 rounded font-medium transition hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(202,138,4,0.7)]"
        >
          About
        </a>

        <a
          href="#book"
          className="bg-yellow-400 text-orange-900 py-3 px-6 rounded font-medium transition hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(202,138,4,0.7)]"
        >
          Book an Appointment
        </a>
      </div>
    </div>
  </RevealOnScroll>
</section>

  );
};
