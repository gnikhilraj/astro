import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from "emailjs-com";

export const Contact = () => {

    const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;


  const [formData, setFormData] = useState({
  name: "",
  email: "",
  message: "",
  phone: "",
  birthDate: "",
  birthTime: "",
  birthPlace: "",
});

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        e.target,
        PUBLIC_KEY
      )
      .then((result) => {
        alert("Message Sent!");
        setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
            birthDate: "",
            birthTime: "",
            birthPlace: "",
          });
      })
      .catch(() => alert("Oops! Something went wrong. Please try again."));
  };

  return (
   <section
  id="book"
  className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-700"
>
  <RevealOnScroll>
    <div className="w-full sm:w-4/5 md:w-3/4 lg:w-2/3 xl:w-[800px] p-10 sm:px-12 my-12 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20">


      <h2 className="text-3xl font-bold mb-8 text-white text-center drop-shadow-lg">
        Get In Touch
      </h2>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="relative">
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            className="w-full bg-white/20 border border-white/30 rounded px-4 py-3 text-white placeholder-white/70 transition focus:outline-none focus:border-white focus:bg-white/30 shadow-inner"
            placeholder="Name..."
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />
        </div>

        <div className="relative">
  <input
    type="date"
    id="birthDate"
    name="birthDate"
    required
    value={formData.birthDate}
    className="w-full bg-white/20 border border-white/30 rounded px-4 py-3 text-white placeholder-white/70 transition focus:outline-none focus:border-white focus:bg-white/30 shadow-inner"
    placeholder="Birth Date"
    onChange={(e) =>
      setFormData({ ...formData, birthDate: e.target.value })
    }
  />
</div>

{/* Birth Time */}
<div className="relative">
  <input
    type="time"
    id="birthTime"
    name="birthTime"
    required
    value={formData.birthTime}
    className="w-full bg-white/20 border border-white/30 rounded px-4 py-3 text-white placeholder-white/70 transition focus:outline-none focus:border-white focus:bg-white/30 shadow-inner"
    placeholder="Birth Time"
    onChange={(e) =>
      setFormData({ ...formData, birthTime: e.target.value })
    }
  />
</div>

{/* Birth Place */}
<div className="relative">
  <input
    type="text"
    id="birthPlace"
    name="birthPlace"
    required
    value={formData.birthPlace}
    className="w-full bg-white/20 border border-white/30 rounded px-4 py-3 text-white placeholder-white/70 transition focus:outline-none focus:border-white focus:bg-white/30 shadow-inner"
    placeholder="Birth Place (City, Country)"
    onChange={(e) =>
      setFormData({ ...formData, birthPlace: e.target.value })
    }
  />
</div>



        <div className="relative">
  <input
    type="tel"
    id="phone"
    name="phone"
    required
    value={formData.phone}
    className="w-full bg-white/20 border border-white/30 rounded px-4 py-3 text-white placeholder-white/70 transition focus:outline-none focus:border-white focus:bg-white/30 shadow-inner"
    placeholder="Phone Number"
    onChange={(e) =>
      setFormData({ ...formData, phone: e.target.value })
    }
  />
</div>

        <div className="relative">
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            className="w-full bg-white/20 border border-white/30 rounded px-4 py-3 text-white placeholder-white/70 transition focus:outline-none focus:border-white focus:bg-white/30 shadow-inner"
            placeholder="example@gmail.com"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>

        <div className="relative">
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            className="w-full bg-white/20 border border-white/30 rounded px-4 py-3 text-white placeholder-white/70 transition focus:outline-none focus:border-white focus:bg-white/30 shadow-inner"
            placeholder="Your Message..."
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 px-6 rounded font-semibold shadow-md hover:shadow-lg hover:from-blue-700 hover:to-cyan-600 transition transform hover:-translate-y-0.5"
        >
          Send Message
        </button>
      </form>
    </div>
  </RevealOnScroll>
</section>

  );
};