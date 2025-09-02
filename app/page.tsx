"use client";

import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import Lanyard from "./components/Lanyard/Lanyard";
import emailjs from "emailjs-com";
import { Typewriter } from "react-simple-typewriter";
import { useState, useEffect } from "react";

export default function Home() {
  // 🔹 STATE & EFFECT untuk skill
  const skills = ["JavaScript", "React.js", "Node.js", "IoT (ESP32, ESP8266)", "Database (MySQL, MongoDB)", "Tailwind CSS"];
  const [currentSkill, setCurrentSkill] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skills.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [skills.length]);

  // 🔹 Handle submit form
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    try {
      await emailjs.sendForm(
        "service_ctsvsw4", // Service ID
        "template_g0twowp", // Template ID
        form,
        "xLTYRGaQlWaLLwkPC" // PUBLIC KEY dari EmailJS
      );
      alert("Pesan berhasil dikirim!");
      form.reset();
    } catch (err) {
      console.error(err);
      alert("Gagal mengirim pesan. Coba lagi nanti.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100 overflow-x-hidden relative">
      {/* Background animasi */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 left-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-80 right-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto h-screen flex items-center px-6">
        <div className="grid grid-cols-12 gap-6 w-full">
          {/* Kiri */}
          <div className="col-span-12 md:col-span-6 flex flex-col justify-center">
            <h1 className="text-5xl font-bold mb-4 leading-snug">
              Halo, Saya <br />
              <span className="text-red-400">
                <Typewriter words={["Riki Dwi Harianto"]} loop={false} cursor cursorStyle="|" typeSpeed={100} deleteSpeed={50} delaySpeed={1000} />
              </span>
            </h1>

            <h2 className="text-xl font-medium mb-6 text-gray-300">Fullstack Developer | IoT Enthusiast</h2>

            {/* Skill bergantian */}
            <p className="text-lg text-blue-400 font-semibold transition-opacity duration-500 ease-in-out">{skills[currentSkill]}</p>

            <p className="mb-8 text-gray-400 leading-relaxed">Saya membangun aplikasi web modern dengan Laravel, React, dan teknologi IoT. Fokus pada desain minimalis, performa, dan solusi yang berdampak nyata. 🚀</p>

            {/* Tombol Sosial */}
            <div className="flex gap-4">
              <a href="https://github.com/" target="_blank" className="p-3 bg-gray-800 shadow-md rounded-full hover:bg-gray-700 transition">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com/" target="_blank" className="p-3 bg-gray-800 shadow-md rounded-full hover:bg-gray-700 transition">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:email@email.com" className="p-3 bg-gray-800 shadow-md rounded-full hover:bg-gray-700 transition">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Kanan: Lanyard */}
          <div className="col-span-12 md:col-span-6 flex items-center justify-center relative">
            <div className="w-full h-[600px]">
              <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} />
            </div>
          </div>
        </div>
      </div>

      {/* Sertifikat */}
      <section className="container mx-auto px-6 py-5 -mt-20">
        <h2 className="text-3xl font-bold mb-10 text-center">📜 Sertifikat</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Laravel Fundamentals", issuer: "Dicoding", year: "2024", img: "/images/cert-laravel.png" },
            { title: "React Advanced", issuer: "Udemy", year: "2023", img: "/images/cert-react.png" },
            { title: "IoT Development", issuer: "Cisco", year: "2022", img: "/images/cert-iot.png" },
          ].map((cert, i) => (
            <div key={i} className="bg-gray-800 rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden">
              <img src={cert.img} alt={cert.title} className="w-full h-40 object-cover" />
              <div className="p-6">
                <h3 className="font-semibold text-lg">{cert.title}</h3>
                <p className="text-sm text-gray-400">
                  {cert.issuer} • {cert.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Proyek */}
      <section className="container mx-auto px-6 py-5">
        <h2 className="text-3xl font-bold mb-10 text-center">💻 Proyek</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Manajemen Peternakan", desc: "Aplikasi berbasis web untuk mengelola data ternak, jadwal pakan, dan prediksi kelahiran.", link: "#" },
            { title: "IoT Monitoring Suhu", desc: "Sistem IoT untuk memantau suhu kumbung jamur dengan ESP32 & sensor DHT.", link: "#" },
            { title: "Portfolio Website", desc: "Website pribadi dengan React dan TailwindCSS untuk menampilkan profil & karya.", link: "#" },
          ].map((project, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-lg transition flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                <p className="text-sm text-gray-400 mb-4">{project.desc}</p>
              </div>
              <a href={project.link} className="text-red-400 text-sm flex items-center gap-1 hover:underline">
                Lihat Proyek <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-10 text-center">📩 Contact</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Info Sosial Media */}
          <div className="flex flex-col justify-center">
            <p className="text-gray-400 mb-6">Ingin berdiskusi atau konsultasi project? Silakan hubungi saya melalui email atau sosial media di bawah, atau isi form di samping.</p>

            <div className="space-y-3 text-gray-300 mb-6">
              <p>
                <span className="font-semibold">Email:</span> riki@email.com
              </p>
              <p>
                <span className="font-semibold">Lokasi:</span> Jakarta, Indonesia
              </p>
            </div>

            {/* Sosial Media Links */}
            <div className="flex flex-wrap gap-4">
              <a href="https://github.com/" target="_blank" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition">
                <i className="fa-brands fa-github w-5 h-5"></i>
              </a>
              <a href="https://linkedin.com/" target="_blank" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition">
                <i className="fa-brands fa-linkedin w-5 h-5"></i>
              </a>
              <a href="https://instagram.com/" target="_blank" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition">
                <i className="fa-brands fa-instagram w-5 h-5"></i>
              </a>
              <a href="https://tiktok.com/" target="_blank" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition">
                <i className="fa-brands fa-tiktok w-5 h-5"></i>
              </a>
              <a href="https://facebook.com/" target="_blank" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition">
                <i className="fa-brands fa-facebook w-5 h-5"></i>
              </a>
              <a href="https://youtube.com/" target="_blank" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition">
                <i className="fa-brands fa-youtube w-5 h-5"></i>
              </a>
            </div>
          </div>

          {/* Form Konsultasi */}
          <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-2xl shadow-md space-y-4">
            <h3 className="text-xl font-semibold mb-4">Form Konsultasi Project</h3>
            <input type="text" name="name" placeholder="Nama Anda" required className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-400" />
            <input type="email" name="email" placeholder="Email Anda" required className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-400" />
            <input type="text" name="subject" placeholder="Subjek" required className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-400" />
            <textarea name="message" rows={5} placeholder="Ceritakan project Anda..." required className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-400"></textarea>
            <button type="submit" className="w-full bg-red-500 hover:bg-red-600 transition text-white p-3 rounded-lg font-semibold">
              Kirim
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
