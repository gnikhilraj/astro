import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20 bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-700"
    >
      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center text-yellow-100">
         
        
          <div>
            <h2 className="text-4xl font-extrabold mb-6 from-white-300 to-red-600 bg-clip-text leading-tight drop-shadow-lg">
              About the Astrologer
            </h2>

            <p className="text-yellow-100 text-lg mb-6 drop-shadow-md">
              With over 20 years of dedicated practice in Vedic astrology, numerology, and horoscope reading, I guide clients toward clarity and empowerment.
              My mission is to blend ancient wisdom with modern insight to help you navigate your life's challenges and embrace your true potential.
            </p>

            {/* Expertise Tags */}
            <div className="mb-8 flex flex-wrap gap-3">
              {[
                "Vedic Astrology",
                "Numerology",
                "Horoscope Reading",
                "Palmistry",
                "Career Guidance",
                "Love & Relationships",
                "Health Forecast",
                "Astro Counseling",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-yellow-400/20 text-yellow-200 py-1.5 px-4 rounded-full text-sm font-semibold hover:bg-yellow-400/40 cursor-default select-none transition"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Milestones */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Milestones & Certifications</h3>
              <ul className="list-disc list-inside space-y-2 text-yellow-200">
                <li>Certified Astrologer - International Academy of Astrology (2005)</li>
                <li>Published author of "Stars & You" - A Guide to Self-Discovery (2012)</li>
                <li>Featured Expert in "Cosmic Life Magazine" (2018)</li>
                <li>Over 5,000 personal consultations delivered worldwide</li>
              </ul>
            </div>

            {/* Inspiring Quote */}
            <blockquote className="border-l-4 border-yellow-300 pl-4 italic text-yellow-200 mb-8 drop-shadow-md">
              "The stars incline; they do not bind." – William Shakespeare
            </blockquote>

            {/* Call-to-action */}
            <a
              href="#book"
              className="inline-block bg-yellow-400 text-orange-900 font-semibold py-3 px-8 rounded shadow-md hover:bg-yellow-500 hover:shadow-lg transition"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
