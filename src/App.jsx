import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import {
  BiEnvelopeOpen,
  BiHomeHeart,
  BiInfoCircle,
  BiImages,
  BiEnvelope,
  BiCalendarHeart,
  BiCalendar,
  BiMap,
  BiUser,
  BiGroup,
  BiCheck,
  BiSend,
} from "react-icons/bi";

// ------------------------------------------------------------
// 1. GELEMBUNG INTERAKTIF – 55 GELEMBUNG, WARNA PASTEL, BISA PECAH
// ------------------------------------------------------------
const FloatingBubbles = ({ isActive }) => {
  const [bubbles, setBubbles] = useState(() =>
    Array.from({ length: 55 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 30 + 15,
      duration: Math.random() * 12 + 15,
      delay: Math.random() * 8,
      xMove: Math.random() * 100 - 50,
      color: `rgba(${200 + Math.floor(Math.random() * 55)}, ${
        180 + Math.floor(Math.random() * 75)
      }, 255, ${Math.random() * 0.3 + 0.2})`,
    }))
  );

  const popBubble = (id, e) => {
    e.stopPropagation();
    setBubbles((prev) => prev.filter((b) => b.id !== id));
    const ripple = document.createElement("div");
    ripple.className =
      "fixed w-10 h-10 bg-white/70 rounded-full pointer-events-none animate-ripple z-50";
    ripple.style.left = `${e.clientX - 20}px`;
    ripple.style.top = `${e.clientY - 20}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 1000);
  };

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {bubbles.map((b) => (
        <motion.div
          key={b.id}
          className="absolute rounded-full backdrop-blur-sm cursor-pointer pointer-events-auto"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            bottom: "-10%",
            background: b.color,
            boxShadow: `0 0 12px ${b.color}`,
          }}
          initial={{ y: "0vh", x: 0 }}
          animate={{ y: "-120vh", x: [0, b.xMove, 0] }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: "linear",
            delay: b.delay,
          }}
          whileHover={{ scale: 1.4, transition: { duration: 0.2 } }}
          onClick={(e) => popBubble(b.id, e)}
        />
      ))}
    </div>
  );
};

// ------------------------------------------------------------
// 2. RIAK AIR DI KURSOR (HANYA DESKTOP)
// ------------------------------------------------------------
const WaterRipple = () => {
  useEffect(() => {
    let timeout;
    const handleMouseMove = (e) => {
      if (window.innerWidth < 768) return;
      if (timeout) cancelAnimationFrame(timeout);
      timeout = requestAnimationFrame(() => {
        const ripple = document.createElement("div");
        ripple.className =
          "fixed w-10 h-10 bg-[#b8e2f0]/30 rounded-full pointer-events-none animate-ripple z-40";
        ripple.style.left = `${e.clientX - 20}px`;
        ripple.style.top = `${e.clientY - 20}px`;
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 800);
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  return null;
};

// ------------------------------------------------------------
// 3. KARAKTER PUTRI DUYUNG – BERENANG + NGOMONG
// ------------------------------------------------------------
const MermaidCharacter = () => {
  const [position, setPosition] = useState({ x: 20, y: 15 });
  const [isVisible, setIsVisible] = useState(true);
  const direction = useRef(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => {
        let newX = prev.x + direction.current * 1.8;
        if (newX > 88) {
          newX = 88;
          direction.current = -1;
        } else if (newX < 5) {
          newX = 5;
          direction.current = 1;
        }
        return { x: newX, y: prev.y + (Math.random() * 3 - 1.5) };
      });
    }, 200);
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed bottom-[18%] z-30 cursor-pointer pointer-events-auto drop-shadow-2xl"
      style={{ left: `${position.x}%` }}
      animate={{ y: [0, -18, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
      onClick={() => {
        setIsVisible(false);
        setTimeout(() => setIsVisible(true), 2500);
        Swal.fire({
          icon: "success",
          title: "🧜‍♀️ Hai, aku Luna!",
          text: "Senang kamu datang ke pesta lautku!",
          confirmButtonColor: "#fb7185",
          timer: 3000,
        });
      }}
    >
      <span className="text-7xl filter drop-shadow-[0_0_20px_rgba(255,182,193,0.8)]">
        🧜‍♀️
      </span>
    </motion.div>
  );
};

// ------------------------------------------------------------
// 4. KERANG AJAIB – BISA DIAJAK NGOMONG
// ------------------------------------------------------------
const MagicShell = () => {
  return (
    <motion.div
      className="fixed bottom-24 right-5 z-40 text-6xl cursor-pointer pointer-events-auto drop-shadow-xl"
      whileHover={{ rotate: [0, -15, 15, -15, 0], scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      onClick={() =>
        Swal.fire({
          title: "🐚 Kerang Ajaib",
          text: "Selamat datang di Istana Duyung! Semoga harimu seindah ombak.",
          icon: "info",
          confirmButtonColor: "#0a5e66",
          background: "#e3f0f5",
        })
      }
    >
      🐚
    </motion.div>
  );
};

// ------------------------------------------------------------
// 5. GEROMBOLAN HEWAN LAUT – IKAN, BINTANG, PAUS, DLL
// ------------------------------------------------------------
const SeaCreatures = () => {
  const creatures = [
    { icon: "🐟", size: "text-4xl", left: 5, top: 20, delay: 0, duration: 7 },
    { icon: "🐠", size: "text-5xl", left: 85, top: 40, delay: 2, duration: 9 },
    { icon: "🐡", size: "text-5xl", left: 15, top: 70, delay: 1, duration: 8 },
    { icon: "🐙", size: "text-6xl", left: 70, top: 15, delay: 3, duration: 10 },
    { icon: "🦑", size: "text-5xl", left: 45, top: 85, delay: 0.5, duration: 11 },
    { icon: "🦐", size: "text-4xl", left: 92, top: 65, delay: 4, duration: 6 },
    { icon: "🦀", size: "text-5xl", left: 10, top: 45, delay: 2.5, duration: 9 },
    { icon: "🐚", size: "text-5xl", left: 30, top: 10, delay: 1.2, duration: 12 },
    { icon: "🐚", size: "text-4xl", left: 78, top: 88, delay: 3.8, duration: 7 },
    { icon: "⭐", size: "text-5xl", left: 22, top: 55, delay: 5, duration: 8 },
    { icon: "🌟", size: "text-5xl", left: 60, top: 30, delay: 2.7, duration: 9 },
    { icon: "🐠", size: "text-4xl", left: 40, top: 95, delay: 6, duration: 10 },
    { icon: "🐟", size: "text-4xl", left: 52, top: 7, delay: 0.8, duration: 8 },
    { icon: "🐳", size: "text-7xl", left: 12, top: 80, delay: 7, duration: 15 },
    { icon: "🐋", size: "text-7xl", left: 82, top: 55, delay: 4.5, duration: 14 },
    { icon: "🧜‍♀️", size: "text-6xl", left: 68, top: 72, delay: 9, duration: 12 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {creatures.map((c, i) => (
        <motion.div
          key={i}
          className={`absolute ${c.size} opacity-40 drop-shadow-2xl pointer-events-auto cursor-pointer hover:opacity-100 hover:scale-150 transition-all`}
          style={{ left: `${c.left}%`, top: `${c.top}%` }}
          animate={{
            y: [0, -30, 0, 30, 0],
            x: [0, 20, -20, 10, 0],
            rotate: [0, 10, -10, 5, 0],
          }}
          transition={{
            duration: c.duration,
            repeat: Infinity,
            delay: c.delay,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.8, opacity: 0.9 }}
          onClick={() =>
            Swal.fire({
              icon: "info",
              title: `${c.icon} Halo!`,
              text: "Aku penghuni istana duyung 🐚",
              confirmButtonColor: "#fb7185",
              timer: 2000,
              showConfirmButton: false,
            })
          }
        >
          {c.icon}
        </motion.div>
      ))}
    </div>
  );
};

// ------------------------------------------------------------
// 6. OMBak INTERAKTIF (HOVER)
// ------------------------------------------------------------
const InteractiveWave = () => {
  return (
    <motion.div
      className="absolute bottom-0 left-0 w-full h-24 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDEyMCIgcHJlc2VydmVBc3BlY3RSYXRpbz0ibm9uZSI+PHBhdGggZD0iTTAsMFY0Ni4yOWM0Ny43OSwyMi4yLDEwMy41OSwzMi4xNywxNTgsMjgsNzAuMzYtNS4zNywxMzYuMzMtMzMuMzEsMjA2LjgtMzcuNSA0MzguNjQtMzIuNDMsNTEyLjM0LTUzLjY3LDU4My03Mi4wNSA2OS4yNy0xOCwxMzguMy0yNC44OCwyMDkuNC0xMy4wOCAzNi4xNSw2LDY5Ljg1LDE3Ljg0LDEwNC40NSwyOS4zNEM5ODkuNDksMjUsMTExMywxNC4yOSwxMjAwLDUyLjQ3VjBaIiBvcGFjaXR5PSIwLjM1IiBmaWxsPSIjZmZkOWUyIj48L3BhdGg+PC9zdmc+')] bg-cover bg-bottom opacity-40"
      whileHover={{ scaleY: 1.2, opacity: 0.7 }}
      transition={{ duration: 0.5 }}
    />
  );
};

// ------------------------------------------------------------
// 7. DEKORASI KARANG & RUMPUT LAUT
// ------------------------------------------------------------
const CoralDecorations = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full h-40 pointer-events-none z-0 flex justify-around items-end opacity-30">
      <span className="text-8xl transform rotate-45">🪸</span>
      <span className="text-7xl">🌿</span>
      <span className="text-9xl">🌊</span>
      <span className="text-8xl">🪨</span>
      <span className="text-7xl transform -rotate-12">🌿</span>
      <span className="text-8xl">🪸</span>
    </div>
  );
};

// ------------------------------------------------------------
// 8. GALERI – CORAL GALLERY (INTERAKTIF, RESPONSIF)
// ------------------------------------------------------------
const CoralGallery = () => {
  const galleryImages = [
    {
      id: 1,
      url: "/images/foto1.jpg",
      alt: "Mermaid 1",
      bg: "bg-[#ffdbdb]",
      msg: "Putri duyung kecil sedang bermain gelembung! 🫧",
    },
    {
      id: 2,
      url: "/images/foto2.jpg",
      alt: "Mermaid 2",
      bg: "bg-[#f9e7fd]",
      msg: "Dia suka menyanyi di bawah laut 🎶",
    },
    {
      id: 3,
      url: "/images/foto3.jpg",
      alt: "Mermaid 3",
      bg: "bg-[#e5f2f2]",
      msg: "Bersama teman-teman ikan 🐠",
    },
    {
      id: 4,
      url: "/images/foto (2).jpeg",
      alt: "Mermaid 4",
      bg: "bg-[#ffe2ec]",
      msg: "Koleksi kerang ajaib 🐚",
    },
    {
      id: 5,
      url: "/images/foto (4).jpeg",
      alt: "Mermaid 5",
      bg: "bg-[#ffe6c1]",
      msg: "Bintang laut kesayangan ⭐",
    },
    {
      id: 6,
      url: "https://cdn-icons-png.flaticon.com/512/3050/3050988.png",
      alt: "Mermaid 6",
      bg: "bg-[#fadfeb]",
      msg: "Menari di taman karang 🪸",
    },
    {
      id: 7,
      url: "https://cdn-icons-png.flaticon.com/512/2642/2642374.png",
      alt: "Mermaid 7",
      bg: "bg-[#c0e6df]",
      msg: "Petualangan di istana duyung 🏰",
    },
    {
      id: 8,
      url: "https://cdn-icons-png.flaticon.com/512/3183/3183993.png",
      alt: "Mermaid 8",
      bg: "bg-[#ffe6f0]",
      msg: "Luna dan Aurora berenang bersama 🧜‍♀️🧜‍♀️",
    },
  ];

  return (
    <section id="gallery" className="relative py-20 bg-gradient-to-b from-[#f6fdfb] to-[#e5f6f6] overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 text-center relative z-20">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="inline-block"
        >
          <BiImages className="text-6xl text-[#c38e9e] mx-auto drop-shadow-lg" />
        </motion.div>
        <h2 className="text-5xl md:text-5xl font-bold text-[#306a73] mt-2 mb-3 font-satisfy drop-shadow">
          coral gallery
        </h2>
        <p className="text-[#586e6e] text-lg mb-12">
          potret duyung kecil, lucu dan menggemaskan 📸
        </p>

        {/* Grid responsif */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryImages.map((img) => (
            <motion.div
              key={img.id}
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className={`${img.bg} rounded-[2.5rem] p-4 shadow-xl border-4 border-white/80 backdrop-blur-sm cursor-pointer transition-all`}
              onClick={() =>
                Swal.fire({
                  icon: "info",
                  title: "🐚 Cerita Duyung",
                  text: img.msg,
                  confirmButtonColor: "#fb7185",
                  background: "#ffe5ec",
                  timer: 2500,
                  showConfirmButton: false,
                })
              }
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-48 object-cover rounded-2xl border-4 border-white shadow-lg bg-white/30"
              />
              <p className="mt-3 text-[#3d6b6e] font-medium text-sm italic">
                ✨ klik untuk cerita
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-[#69878a] mt-12 bg-white/70 inline-block px-8 py-3 rounded-full shadow-md border border-pink-200"
        >
          🪸 masih banyak foto di pesta nanti! 🪸
        </motion.p>
      </div>
    </section>
  );
};

// ------------------------------------------------------------
// 9. COUNTDOWN
// ------------------------------------------------------------
const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = new Date(targetDate) - new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex flex-wrap justify-center gap-2 my-8">
      {Object.entries(timeLeft).map(([unit, value], index) => (
        <motion.div
          key={unit}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1, type: "spring" }}
          whileHover={{ y: -5, scale: 1.1 }}
          className="bg-white/60 backdrop-blur-md shadow-xl border-2 border-pink-200 rounded-2xl p-3 w-20 flex flex-col items-center cursor-pointer"
        >
          <span className="text-[#1e3d42] font-bold text-2xl">{value}</span>
          <span className="text-[#e74694] font-bold text-xs uppercase tracking-wider">
            {unit}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

// ------------------------------------------------------------
// 10. MAIN APP
// ------------------------------------------------------------
export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [guestName, setGuestName] = useState("Bunda/Ayah/Teman Istimewa");
  const audioRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    if (to) setGuestName(to);

    if (!isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpened]);

  const handleOpenInvite = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current.play().catch((e) => console.log("Audio play failed:", e));
    }
    setTimeout(() => {
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const submitForm = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const form = e.target;
    
    // --- BAGIAN INI YANG DIUBAH SEDIKIT ---
    const formData = new FormData(form);
    const dataToSend = new URLSearchParams(formData); // Ubah format agar mudah dibaca Google
    // --------------------------------------

    try {
      await fetch("https://script.google.com/macros/s/AKfycbyS695o-0j9fls5y9kcVNmFfsJ7bgTTezZ3LvgrBDIhkz7ho-8iWq0IhpL4HmeaRy2PWQ/exec", {
        method: "POST",
        body: dataToSend, // Gunakan dataToSend di sini
        mode: "no-cors"
      });
      
      Swal.fire({
        icon: "success",
        title: "Terima kasih!",
        text: "Konfirmasi kehadiran berhasil dikirim 💌",
        confirmButtonColor: "#fb7185",
        background: "#ffe5ec",
        iconColor: "#e74694",
      });
      form.reset();
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Ombaknya kencang!",
        text: "Coba kirim lagi nanti ya 🐚",
        confirmButtonColor: "#f43f5e",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, type: "spring", bounce: 0.4 },
    },
  };

  return (
    <div className="font-quicksand text-[#1f2937] relative overflow-x-hidden bg-[#fef9fc] min-h-screen selection:bg-pink-300 selection:text-white">
      <audio ref={audioRef} src="audio/putriduyung.mp3" loop />

      {/* ===== SEMUA ASET LAUT ===== */}
      <WaterRipple />
      <FloatingBubbles isActive={isOpened} />
      <SeaCreatures />
      <CoralDecorations />

      {isOpened && (
        <>
          <MermaidCharacter />
          <MagicShell />
        </>
      )}

      {/* Dekorasi ekstra – ikan kecil tambahan */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.span
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute bottom-[15%] left-[8%] text-5xl opacity-20 drop-shadow-lg"
        >
          🐟
        </motion.span>
        <motion.span
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-[25%] right-[15%] text-6xl opacity-20 drop-shadow-lg"
        >
          🐠
        </motion.span>
      </div>

      {/* NAVBAR */}
      <nav
        className={`fixed bottom-4 left-2 right-2 z-50 rounded-full py-2 px-4 shadow-2xl backdrop-blur-lg bg-[#ffb6c1]/90 border-2 border-white/70 md:left-auto md:right-auto md:mx-auto md:max-w-md transition-all duration-500 ${
          isOpened
            ? "translate-y-0 opacity-100"
            : "translate-y-20 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex justify-between items-center text-white">
          <motion.a
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            href="#home"
            className="flex flex-col items-center text-xs font-medium"
          >
            <BiHomeHeart className="text-2xl drop-shadow-lg" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            href="#info"
            className="flex flex-col items-center text-xs font-medium"
          >
            <BiInfoCircle className="text-2xl drop-shadow-lg" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            href="#gallery"
            className="flex flex-col items-center text-xs font-medium"
          >
            <BiImages className="text-2xl drop-shadow-lg" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            href="#rsvp"
            className="flex flex-col items-center text-xs font-medium"
          >
            <BiEnvelope className="text-2xl drop-shadow-lg" />
          </motion.a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="hero"
        className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#ffe4ec] to-[#c0e6ed]"
      >
        <InteractiveWave />
        <div className="relative z-20 text-center px-5 max-w-3xl mx-auto">
          <div className="flex justify-center mb-3">
            <motion.span
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-7xl inline-block drop-shadow-xl cursor-pointer"
            >
              🧜‍♀️
            </motion.span>
            <motion.span
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="text-7xl inline-block drop-shadow-xl -ml-4 scale-x-[-1] cursor-pointer"
            >
              🧜‍♀️
            </motion.span>
          </div>
          <motion.p
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#6b4e71] font-medium bg-white/70 backdrop-blur-md inline-block px-5 py-2.5 rounded-full shadow-md border border-white/50"
          >
            ⋆｡°✩ undangan mermaid party ✩°｡⋆
          </motion.p>

          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold text-[#1f4e5f] mt-5 drop-shadow-2xl font-satisfy"
          >
            Zhahira & Zhafira
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-4 bg-clip-text text-transparent bg-gradient-to-r from-[#b9808a] to-[#2b7a8a] text-2xl md:text-3xl font-semibold drop-shadow"
          >
            💖 putri-putri kembar kami 💖
          </motion.div>

          <motion.h4
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-lg mt-4 text-[#314e52] font-medium bg-white/40 backdrop-blur-md inline-block px-5 py-2 rounded-full border border-white/60"
          >
            Kepada <span className="font-bold text-[#b34167]">{guestName}</span>
          </motion.h4>

          <Countdown targetDate="2026-02-15T11:00:00" />

          <AnimatePresence>
            {!isOpened && (
              <motion.button
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 10px 20px rgba(251, 113, 133, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenInvite}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#fda4af] to-[#f472b6] text-white font-bold px-8 py-4 rounded-full shadow-2xl text-lg border-2 border-white/70 relative overflow-hidden group"
              >
                <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
                <BiEnvelopeOpen className="text-2xl animate-bounce" /> Buka
                Undangan Laut 🫧
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* HOME SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#ffefef] via-[#fef9f2] to-[#e8f3f0] px-4 py-20"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="max-w-3xl mx-auto text-center relative z-20"
        >
          <h2 className="text-4xl md:text-5xl text-[#1f6a7a] font-bold mb-6 font-satisfy">
            Assalamualaikum,
          </h2>
          <p className="text-lg md:text-xl text-[#585b5e] bg-white/70 backdrop-blur-md p-6 rounded-3xl shadow-lg border border-white/50 leading-relaxed">
            Dengan hati sejernih lautan, kami mengundang putri-putri kecil dan
            bidadari laut{" "}
            <span className="font-extrabold text-[#bd4b6e]">{guestName}</span>{" "}
            di acara syukuran ulang tahun ke-3 bidadari kembar kami:
          </p>

          <div className="my-10 flex justify-center gap-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="relative group cursor-pointer"
            >
              <img
                src="/images/foto (2).jpeg"
                alt="Zhahira"
                className="w-36 h-36 md:w-44 md:h-44 object-cover rounded-full ring-8 ring-[#ffd9e6] shadow-2xl bg-white"
              />
              <div className="absolute -bottom-3 -right-3 bg-white px-3 py-1 rounded-full shadow-md font-bold text-[#e74694] text-sm">
                Zhahira 🌸
              </div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="relative group mt-8 cursor-pointer"
            >
              <img
                src="/images/foto (4).jpeg"
                alt="Zhafira"
                className="w-36 h-36 md:w-44 md:h-44 object-cover rounded-full ring-8 ring-[#c0e6df] shadow-2xl bg-white"
              />
              <div className="absolute -bottom-3 -right-3 bg-white px-3 py-1 rounded-full shadow-md font-bold text-[#0a5e66] text-sm">
                Zhafira 🐚
              </div>
            </motion.div>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold text-[#024d6e] drop-shadow-2xl mb-2 font-satisfy">
            Zhahira Ghaizka & Zhafira Almahyra
          </h2>
          <p className="text-xl md:text-2xl text-[#946b80] mt-4 mb-2">
            🌿 putri kembar dari
          </p>
          <motion.p
            whileHover={{ scale: 1.05 }}
            className="text-2xl md:text-3xl font-semibold text-[#0a5e66] bg-white/50 inline-block px-6 py-2 rounded-full backdrop-blur-sm shadow-sm cursor-pointer"
          >
            Bapak Dede Nurdiansyah & Ibu Juanita
          </motion.p>
        </motion.div>
      </section>

      {/* INFO SECTION */}
      <section
        id="info"
        className="relative py-20 bg-gradient-to-r from-[#fce9ed] to-[#e3f0f5]"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-6xl mx-auto px-5 relative z-10"
        >
          <div className="text-center mb-14">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <BiCalendarHeart className="text-6xl text-[#d68b9c] drop-shadow mx-auto" />
            </motion.div>
            <h2 className="text-5xl font-bold text-[#0a5c6b] mt-2 font-satisfy">
              Mermaid Schedule
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="rounded-[3rem] p-7 border-4 border-white bg-white/60 backdrop-blur-md shadow-xl transition-all cursor-pointer"
            >
              <h3 className="text-3xl font-semibold text-[#006d77] mb-5 flex items-center gap-2">
                <BiCalendar className="text-[#e74694]" /> Waktu & Tanggal
              </h3>
              <div className="space-y-4 text-lg">
                <p>
                  <span className="font-bold bg-[#ffddee] text-[#b34167] px-4 py-2 rounded-full inline-block shadow-sm">
                    📅 Hari:
                  </span>{" "}
                  Minggu, 15 Februari 2026
                </p>
                <p>
                  <span className="font-bold bg-[#ffddee] text-[#b34167] px-4 py-2 rounded-full inline-block shadow-sm">
                    ⏰ Waktu:
                  </span>{" "}
                  11.00 WIB - Selesai
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="rounded-[3rem] p-7 border-4 border-white bg-white/60 backdrop-blur-md shadow-xl transition-all cursor-pointer"
            >
              <h3 className="text-3xl font-semibold text-[#006d77] mb-4 flex items-center gap-2">
                <BiMap className="text-[#0a5e66]" /> Lokasi Istana
              </h3>
              <p className="text-[#425b5e] text-lg leading-relaxed">
                Jl. Masjid Nurul Yaqin No.216, Cinangka, Kec. Sawangan, Kota Depok, Jawa Barat 16516
                <br />
                <span className="bg-[#fff1e0] block mt-4 p-3 rounded-2xl text-base shadow-sm font-medium">
                  ✨ (Dirumah Cinangka)
                </span>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* CORAL GALLERY SECTION */}
      <CoralGallery />

      {/* RSVP SECTION */}
      <section
        id="rsvp"
        className="min-h-screen flex items-center justify-center bg-gradient-to-t from-[#fadadd] to-[#fff1f5] py-16 px-4"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-2xl mx-auto w-full relative z-20"
        >
          <div className="bg-white/70 backdrop-blur-xl rounded-[4rem] p-8 md:p-12 shadow-2xl border-4 border-white">
            <div className="text-center">
              <motion.span
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl inline-block"
              >
                💌
              </motion.span>
              <h2 className="text-5xl font-bold text-[#176870] mt-2 font-satisfy">
                RSVP Mermaid
              </h2>
            </div>

            <form onSubmit={submitForm} className="mt-10 space-y-6">
              <motion.div whileHover={{ scale: 1.02 }} whileFocus={{ scale: 1.02 }}>
                <label className="block text-left font-bold text-[#e74694] mb-2 text-lg">
                  <BiUser className="inline" /> Nama Lengkap
                </label>
                <input
                  type="text"
                  name="nama"
                  required
                  className="w-full px-6 py-4 rounded-3xl border-2 border-[#fbb1c2] focus:border-[#f75990] focus:ring-4 focus:ring-pink-100 outline-none bg-white/90 shadow-inner transition-all"
                  placeholder="Putri Duyung Ariel"
                />
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-left font-bold text-[#e74694] mb-2 text-lg">
                    <BiGroup className="inline" /> Jumlah
                  </label>
                  <input
                    type="number"
                    name="jumlah"
                    min="1"
                    max="10"
                    defaultValue="1"
                    className="w-full px-6 py-4 rounded-3xl border-2 border-[#fbb1c2] focus:border-[#f75990] focus:ring-4 focus:ring-pink-100 outline-none bg-white/90 shadow-inner transition-all"
                  />
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-left font-bold text-[#e74694] mb-2 text-lg">
                    <BiCheck className="inline" /> Konfirmasi
                  </label>
                  {/* Tambahkan defaultValue="" di tag <select> dan hapus 'selected' di tag <option> */}
<select 
  name="status" 
  required 
  defaultValue="" 
  className="w-full px-5 py-3 rounded-2xl border border-gray-200 focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none transition-all bg-gray-50 text-gray-600 cursor-pointer appearance-none"
>
  <option value="" disabled>— pilih —</option>
  <option value="Hadir">😊 Hadir</option>
  <option value="Tidak Hadir">😞 Berhalangan</option>
</select>
                </motion.div>
              </div>

              <div className="text-center pt-6">
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "#e74694" }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={isLoading}
                  className="bg-gradient-to-r from-[#ff8cae] to-[#fb6f92] text-white text-xl px-14 py-4 rounded-full shadow-xl font-bold border-b-4 border-[#c94f6a] w-full md:w-auto flex justify-center items-center gap-2"
                >
                  {isLoading ? (
                    "Mengirim Gelembung... 🫧"
                  ) : (
                    <>
                      <BiSend className="animate-pulse" /> Kirim ke Laut
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-[#3c808a] to-[#56a5b0] text-white py-8 rounded-t-[5rem] text-center pb-24 md:pb-8 border-t-4 border-white/20">
        <motion.span
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl opacity-80 inline-block mb-3"
        >
          🧜‍♀️🐠
        </motion.span>
        <p className="text-xl font-bold font-satisfy tracking-widest">
          © 2025 – Zhahira Ghaizka & Zhafira Almahyra
        </p>
      </footer>
    </div>
  );
}