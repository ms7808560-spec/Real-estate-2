import { useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "Modern React based shopping experience.",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },
    {
      title: "Portfolio Website",
      desc: "Animated professional portfolio UI.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
    {
      title: "Landing Page",
      desc: "High conversion business landing page.",
      img: "https://images.unsplash.com/photo-1557821552-17105176677c"
    }
  ];

  const properties = [
    {
      title: "Luxury Villa",
      price: "$250,000",
      location: "Lahore, Pakistan",
      img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994"
    },
    {
      title: "Modern Apartment",
      price: "$120,000",
      location: "Islamabad, Pakistan",
      img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"
    },
    {
      title: "Beach House",
      price: "$320,000",
      location: "Karachi, Pakistan",
      img: "https://images.unsplash.com/photo-1501183638710-841dd1904471"
    }
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen">

      {/* NAV */}
      <header className="flex justify-between items-center px-6 py-4 fixed w-full bg-slate-900/70 backdrop-blur-md z-50">
        <h1 className="text-cyan-400 font-bold text-xl">Shakeel.dev</h1>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <nav className="hidden md:flex gap-6">
          {['Home','About','Projects','Real Estate','Contact'].map(i => (
            <a key={i} className="hover:text-cyan-400" href="#">{i}</a>
          ))}
        </nav>
      </header>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold"
        >
          Futuristic Web Developer
        </motion.h1>
        <p className="text-gray-300 mt-4 max-w-xl">
          Building advanced, responsive and modern web applications with React & Tailwind CSS.
        </p>
        <button className="mt-6 bg-cyan-400 text-black px-6 py-2 rounded-lg font-bold">
          Hire Me
        </button>
      </section>

      {/* PROJECTS */}
      <section className="py-20 px-6">
        <h2 className="text-3xl text-cyan-400 font-bold text-center mb-10">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p,i) => (
            <div key={i} className="bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition">
              <img src={p.img} className="h-40 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-cyan-300 font-bold">{p.title}</h3>
                <p className="text-gray-300 text-sm mt-2">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REAL ESTATE */}
      <section className="py-20 px-6 bg-slate-900">
        <h2 className="text-3xl text-cyan-400 font-bold text-center mb-10">Real Estate Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {properties.map((p,i) => (
            <div key={i} className="bg-slate-800 rounded-xl overflow-hidden">
              <img src={p.img} className="h-40 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-lg text-white">{p.title}</h3>
                <p className="text-cyan-400 font-bold">{p.price}</p>
                <p className="text-gray-300 text-sm">📍 {p.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl text-cyan-400 font-bold mb-6">Contact</h2>
        <div className="max-w-md mx-auto space-y-3 text-gray-300">
          <p>📞 03199369122</p>
          <p>📧 ms7808560@gamil.com</p>
          <p>📘 Facebook: Muhammad Shakeel Virk</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 bg-slate-950 border-t border-slate-800">
        © 2026 Shakeel.dev | All Rights Reserved
      </footer>

    </div>
  );
}
