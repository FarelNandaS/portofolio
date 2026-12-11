"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import Card from "./components/card";
import TechBadge from "./components/techBadge";
import LongCard from "./components/longCard";

import "swiper/css";
import "swiper/css/pagination";
import Preloader from "./components/preload";
import { desc, img, title } from "motion/react-client";

export default function Home() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isNavigate, setIsNavigate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeModalImg, setActiveModalImg] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const timeoutRef = useRef(null);

  useEffect(() => {
    const handlerPageLoad = () => {
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    };

    if (document.readyState === "complete") {
      handlerPageLoad();
    } else {
      window.addEventListener("load", handlerPageLoad);
      return () => window.removeEventListener("load", handlerPageLoad);
    }
  }, []);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (isNavigate) return;

    const prev = scrollY.getPrevious() ?? 0;
    if (current > prev && current > 150) {
      setHidden(true);
      setIsOpen(false);
    } else {
      setHidden(false);
    }
  });

  const handlerNavLink = () => {
    setIsNavigate(true);
    setHidden(false);
    setIsOpen(false);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setIsNavigate(false);
      timeoutRef.current = null;
    }, 1200);
  };

  const navLinks = [
    {
      text: "Tentang",
      href: "#tentang",
    },
    {
      text: "Keterampilan",
      href: "#keterampilan",
    },
    {
      text: "Project",
      href: "#project",
    },
    {
      text: "Pengalaman",
      href: "#pengalaman",
    },
  ];

  const techStack = {
    languages: [
      { name: "JavaScript", icon: "/images/tech-stack/JavaScript.svg" },
      { name: "Typescript", icon: "/images/tech-stack/TypeScript.svg" },
      { name: "PHP", icon: "/images/tech-stack/PHP.svg" },
      { name: "Python", icon: "/images/tech-stack/Python.svg" },
    ],
    frameworks: [
      { name: "React", icon: "/images/tech-stack/React.svg" },
      { name: "Next.js", icon: "/images/tech-stack/NextJS.svg" },
      { name: "Laravel", icon: "/images/tech-stack/Laravel.svg" },
      { name: "Tailwind CSS", icon: "/images/tech-stack/TailwindCSS.svg" },
    ],
    tools: [
      { name: "Git", icon: "/images/tech-stack/Git.svg" },
      { name: "Docker", icon: "/images/tech-stack/Docker.svg" },
      { name: "VS Code", icon: "/images/tech-stack/VSCode.svg" },
      { name: "Postman", icon: "/images/tech-stack/Postman.svg" },
    ],
  };

  const projects = [
    {
      title: "TahuAnimeList",
      techs: ["nextjs", "vercel"],
      desc: "TahuAnimeList adalah aplikasi web untuk mengelola dan menjelajahi daftar anime favorit Anda. Dibangun menggunakan Next.js, aplikasi ini menyediakan antarmuka yang ramah pengguna bagi para penggemar anime.",
      href: "https://tahuanimelist.vercel.app",
      img: {
        src: "/images/project/tahuanimelist.webp",
        alt: "priview tahuanimelist.webp",
      },
    },
    {
      title: "Let's Discussion",
      techs: ["laravel", "tailwind"],
      desc: "Ini adalah situs web yang berisi diskusi tentang berbagai hal, dan Anda dapat membuat akun serta mulai membuat topik tentang apa pun yang Anda inginkan. Anda juga dapat memberikan tanggapan dalam suatu topik.",
      href: "https://github.com/FarelNandaS/Discussion",
      img: {
        src: "/images/project/discussion.webp",
        alt: "priview discussion.webp",
      },
    },
    {
      title: "StockinAja",
      techs: ["laravel", "react"],
      desc: "Ini adalah website tentang management gudang yang di buat dengan laravel 13 + react starter kit. Dalam website ini anda bisa mengelola product di gudang anda dengan transparant.",
      href: "https://github.com/FarelNandaS/StockinAja",
      img: {
        src: "/images/project/StockinAja.webp",
        alt: "priview StockinAja.webp"
      }
    },
    {
      title: "Floppy Bird",
      techs: ["javascript"],
      desc: "Ini adalah suatu web game yang terinspirasi dari game legendaris yaitu flappy bird. game ini saya buat untuk tujuan tugas akhir dari kelas game lab menggunakan constract yang berbasis javascript.",
      href: "https://farelnandas.github.io/Flapy-Bird",
      img: {
        src: "/images/project/floppy-bird.webp",
        alt: "priview floopy-bird.webp",
      },
    },
    {
      title: "WeatherCek",
      techs: ["python"],
      desc: "Ini adalah project yang saya buat untuk belajar tentang bahasa pemerograman python. Dasar nya project ini adalah web aplikasi pemantau dan analisis cuaca yang berbasis python.",
      href: "https://github.com/FarelNandaS/WeatherCek",
      img: {
        src: "/images/project/weatherCek.webp",
        alt: "priview WeatherCek.webp"
      }
    },
    {
      title: "MyMoney",
      techs: ["nextjs", "vercel"],
      desc: "Ini adalah project yang saya buat karena terinspirasi oleh teman saya. saya ingin project ini menjadi aplikasi pengelola keuangan seseorang yang sangat berguna.",
      href: "https://mymoney-id.vercel.app",
      img: {
        src: "/images/project/MyMoney.webp",
        alt: "priview MyMoney.webp",
      },
    },
  ];

  const experiances = [
    {
      img: {
        src: "/images/pengalaman/expo-2026.webp",
        alt: "expo-2026",
      },
      title: "Menjadi Peserta Dalam Pameran Expo Expos Jatim 2026",
      desc: "Pada tahun 2026, saya diberikan kesempatan lagi untuk mengikuti pameran bergengsi SMK seluruh Jatim. Setelah saya mengikuti Expo Expos Jatim 2024 saya di berikan kesempatan untuk mengikuti lagi di tahun 2026. dalam pameran ini sekolah saya mempromosikan jasa pembuatan website dan memamerkan hasil website aplikasi milik sekolah maupun individu yang menjadi peserta sebagai ajang unjuk bakat sekolah juga memamerkan sistem yang telah di pakai oleh sekolah saya. Di sana saya membawakan website aplikasi sekolah yang berisi e-presensi, e-pkl, dan banyak lain nya. Adapun website pribadi saya yang saya tampikan seperti game constract dan juga tugas akhir let's discuss saya.",
    },
    {
      img: {
        src: "/images/pengalaman/magang.webp",
        alt: "magang",
      },
      title: "Melakukan Magang di PT.ITPI",
      desc: "Pada tahun 2025, saya melakukan magang di PT.ITPI (PT. ITPRENEUR INDONESIA TECHNOLOGY) selama 7 bulan mulai dari bulan juni hingga bulan desember. Dalam melakukan magang ini saya mendapatkan banyak sekali pengalaman seperti berkolaborasi dengan para senior yang ada di sana, mengetahui alur kerja yang terstruktur, dan juga mencari solusi pemecahan masalah yang paling efisien dan efektif. Selama saya magang saya di percaya untuk membetulkan UI/UX, membuat endpoint API baru, dan menyelesaikan bug yang terjadi tentu dengan bantuan dan arahan dari para senior yang sudah lebih berpengalaman sehingga saya bisa melakukan semua hal tersebut.",
    },
    {
      img: {
        src: "/images/pengalaman/LKS.webp",
        alt: "LKS",
      },
      title: "Mengikuti Lomba Kompetensi Siswa (LKS) 2025",
      desc: "Pada tahun 2025, saya mengikuti sebuah lomba komptensi siswa (LKS) kota surabaya dalam bidang web technology. dalam lomba ini saya di uji dalam pemahaman pembuatan aplikasi berbasis web, yang menuntut saya untuk membuat sebuah web aplikasi full stack secara mandiri dari awal dalam waktu yang ketat, mencangkup perancangan database, pengembangan backend seperti CRUD API, dan implementasi frontend yang responsif. dalam lomba ini memberikan saya sebuah pengalaman untuk bekerja di bawah tekanan, memikirkan solusi yang paling efektif, dan memberikan pengalaman untuk berkompetisi di tingkat kota.",
    },
    {
      img: {
        src: "/images/pengalaman/gamelab.webp",
        alt: "gamelab",
      },
      title: "Mengikut Kelas Gamelab Game Developer",
      desc: "Pada tahun 2024-2025, saya mengikuti sebuah kelas pelatihan milik Gamelab tentang game developer selama 6 bulan. dalam kelas ini saya diberikan pelatihan malalui beberapa modul mulai dari dasar javascript, membangun game melalui engine constract, dan juga game canvas dasar. dalam kelas ini saya mendapatkan pengalaman untuk membuat sebuah game dengan engine constract yang berbasis javascipt dan juga mempelajari dasar javascript hingga dapat membuat sebuah game hanya dengan javascipt.",
    },
    {
      img: {
        src: "/images/pengalaman/expo-2024.webp",
        alt: "expo-2024",
      },
      title: "Menjadi Peserta Dalam Pameran Expo Expos Jatim 2024",
      desc: "Pada tahun 2024, saya berkesempatan untuk mengikuti sebuah pameran bergengsi SMK yang diselengarakan di Grand City dan dibuat oleh provinsi Jawa Timur. Dalam kesempatan ini saya di berikan kepercayaan oleh sekolah untuk mengikuti pameran ini yang pada saat itu berkolaborasi dengan beberapa sekolah lain di Jawa Timur salah satu nya adalah SMK Telkom Malang. Dalam acara tersebut saya mempromosikan sebuah jasa hosting dan juga test security web beberapa pengunjung. Security test yang di uji seperti response test dan exploit web untuk menguji keamana website dari para pengunjung.",
    },
  ];

  const fotoPengalaman = [
    {
      src: "/images/carousel/pengalaman/LKS-1.webp",
      title: "Juara 3 LKS Web Technology 2025",
    },
    {
      src: "/images/carousel/pengalaman/expo-2024-1.webp",
      title: "Peserta Expo Expos Jatim 2024",
    },
    {
      src: "/images/carousel/pengalaman/expo-2024-2.webp",
      title: "Booth Kolaborasi Expo Expos Jatim 2024",
    },
    {
      src: "/images/carousel/pengalaman/expo-2026-1.webp",
      title: "Peserta Expo Expos Jatim 2026",
    },
    {
      src: "/images/carousel/pengalaman/expo-2026-2.webp",
      title: "Peserta Expo Expos Jatim 2026",
    },
  ];

  const sertifikat = [
    {
      src: "/images/carousel/sertifikat/sertifikat-LKS.webp",
      title: "Sertifikat juara 3 LKS Web Technology 2025",
    },
    {
      src: "/images/carousel/sertifikat/sertifikat-game-lab-on-boarding-game-lab.webp",
      title: "Sertifikat Kelas Online Gamelab On Boarding",
    },
    {
      src: "/images/carousel/sertifikat/sertifikat-game-lab-javascript-gamedev.webp",
      title: "Sertifikat Kelas Online Gamelab Javascript Gamedev",
    },
    {
      src: "/images/carousel/sertifikat/sertifikat-game-lab-construct.webp",
      title: "Sertifikat Kelas Online Gamelab Construct",
    },
    {
      src: "/images/carousel/sertifikat/radnet.webp",
      title: "Sertifikat Webinar Domain By Radnet",
    },
    {
      src: "/images/carousel/sertifikat/sertifikat-PKL.webp",
      title: "Sertifikat PKL By SMKN 2 Surabaya",
    },
    {
      src: "/images/carousel/sertifikat/sertifikat-kompetensi.webp",
      title: "Sertifikat Kompetensi",
    },
    {
      src: "/images/carousel/sertifikat/dicoding-data-science-microsoft-fabric.webp",
      title: "Sertifikat Dicoding Data Science Microsoft Fabric",
    },
    {
      src: "/images/carousel/sertifikat/dicoding-membangun-gen-AI-dengan-microsoft-azure.webp",
      title: "Sertifikat Dicoding Membangun Gen AI Dengan Microsoft Azure",
    },
    {
      src: "/images/carousel/sertifikat/hacktiv8-AI-for-work-&-career.webp",
      title: "Sertifikat hactiv8 AI for work & career",
    },
  ];

  const swiperAutoConfig = {
    modules: [Autoplay, Pagination],
    spaceBetween: 20,
    slidesPerView: 1,
    loop: true,
    speed: 2000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 4 },
    },
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader />}
      </AnimatePresence>

      <main className={isLoading ? "h-screen overflow-hidden" : ""}>
        <motion.header
          animate={{
            y: hidden ? -100 : 0,
            opacity: hidden ? 0 : 1,
          }}
          transition={{
            duration: 0.35,
            ease: "easeOut",
          }}
          className="fixed top-0 left-0 right-0 z-30 flex justify-center px-4 pt-3 md:pt-4 pointer-events-none"
        >
          {/* Kapsul Utama: Menyatu antara bar atas dan dropdown mobile */}
          <div className="pointer-events-auto w-full max-w-5xl rounded-2xl bg-primary/90 backdrop-blur-md shadow-lg border border-white/15 overflow-hidden transition-colors">
            {/* Baris Atas (Logo & Tombol Menu) */}
            <div className="flex justify-between items-center px-5 py-2.5">
              <Link
                href="#home"
                onClick={handlerNavLink}
                className="text-base md:text-lg font-bold tracking-tight text-white flex items-center gap-2"
              >
                <span>Farel Nanda</span>
              </Link>

              {/* Navigasi Desktop */}
              <nav className="hidden md:block">
                <ul className="flex items-center gap-1">
                  {navLinks.map((link, i) => (
                    <li key={i}>
                      <Link
                        onClick={handlerNavLink}
                        href={link.href}
                        className="relative px-3.5 py-1.5 text-sm font-medium text-white/85 hover:text-white rounded-xl hover:bg-white/10 transition-all duration-200 block"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Tombol Hamburger Mobile */}
              <button
                aria-label="Toggle Menu"
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-1.5 rounded-lg text-white hover:bg-white/10 transition-colors focus:outline-none"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>

            {/* Lanjutan Dropdown Mobile di dalam kontainer yang sama */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.nav
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="md:hidden overflow-hidden"
                >
                  {/* Garis pemisah tipis antara header dan daftar link */}
                  <div className="mx-4 border-t border-white/15" />

                  <ul className="flex flex-col p-2.5 gap-1">
                    {navLinks.map((link, i) => (
                      <li key={i}>
                        <Link
                          href={link.href}
                          onClick={handlerNavLink}
                          className="block px-3.5 py-2 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                        >
                          {link.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </motion.header>
        <section
          className="h-[100vh] flex flex-col md:flex-row justify-center items-center text-center gap-4 bg-[url('/images/bg-head.jpg')] bg-no-repeat bg-cover bg-fixed bg-opacity-5"
          id="home"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src={"/images/programmer.svg"}
              alt="Programmer"
              width={400}
              height={400}
              priority
              loading="eager"
            ></Image>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:text-start flex flex-col justify-center"
          >
            <h1 className="font-extrabold text-5xl">FAREL NANDA SETIAWAN</h1>
            <h2 className="text-4xl">JUNIOR PROGRAMMER</h2>
            <div className="w-full flex justify-center md:justify-start">
              <Link
                href="#tentang"
                className="bg-primary flex w-fit mt-2 p-2 rounded text-xl"
              >
                Tentang
              </Link>
            </div>
          </motion.div>
        </section>

        <section
          className="min-h-[110vh] flex justify-center items-center gap-4 z-10 relative bg-primary"
          id="tentang"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col md:flex-row justify-center items-center gap-8 m-8 w-[80%]"
          >
            <Image
              src={"/images/foto_diri.webp"}
              width={300}
              height={300}
              className="md:w-1/4 rounded-xl bg-darker"
              alt="foto diri"
            />
            <div className="flex flex-col gap-4">
              <h3 className="text-3xl font-bold">Tentang Saya</h3>
              <p>
                Hallo! Saya Farel Nanda Setiawan, seorang junior programmer yang
                sedang meniti karier di dunia pemrograman. Sebagai seorang
                lulusan SMK jurusan Rekayasa Perangkat Lunak, saya memiliki
                semangat tinggi untuk terus belajar dan mengembangkan solusi
                inovatif melalui pemrograman. Saya memiliki pengalaman berlomba
                dalam bidang Web Technology dan meraih juara 3 setingkat kota
                surabaya tahun 2025. Selain itu saya juga sering mengikuti
                aktivitas di dalam maupun di luar sekolah.
              </p>
              <p>
                Melalui pemrograman saya berminat untuk terus belajar dan
                memberikan solusi pada masalah yang diberikan. Dengan terus
                berkembangnya teknologi informasi saat ini yang membuat saya
                ingin terus belajar dan terus mencari pengalaman sebanyak-banyak
                nya. Dan dengan terus nya era yang berkembang yang membuat saya
                ingin selalu memberikan solusi kepada semua masalah yang
                diberikan kepada saya dengan pemrograman.
              </p>
            </div>
          </motion.div>
        </section>

        <section
          className="min-h-[110vh] bg-darker gap-8 p-4 flex flex-col justify-center items-center"
          id="keterampilan"
        >
          <h3 className="font-bold text-3xl mt-4 ">Keterampilan</h3>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col md:flex-row justify-center w-[90vw]"
          >
            <Image
              src={"/images/tech-stack.svg"}
              alt="Tech Stack"
              width={300}
              height={300}
              className=" mb-4 md:mb-0 md:w-1/3 w-[90vw]"
            />
            <div className="md:w-2/3 md:ml-12 w-[90vw]">
              <div className="flex flex-col w-[100%] mb-4">
                <h5 className="text-2xl font-bold mb-4">Bahasa pemrograman</h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {techStack.languages.map((item, index) => (
                    <TechBadge name={item.name} icon={item.icon} key={index} />
                  ))}
                </div>
              </div>
              <div className="flex flex-col w-[100%] mb-4">
                <h5 className="text-2xl font-bold mb-4">Framework & Library</h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {techStack.frameworks.map((item, index) => (
                    <TechBadge name={item.name} icon={item.icon} key={index} />
                  ))}
                </div>
              </div>
              <div className="flex flex-col w-[100%] mb-4">
                <h5 className="text-2xl font-bold mb-4">Tools</h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {techStack.tools.map((item, index) => (
                    <TechBadge name={item.name} icon={item.icon} key={index} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section
          className="min-h-[110vh] bg-primary gap-8 p-4 flex flex-col justify-center items-center"
          id="project"
        >
          <h3 className="font-bold text-3xl mt-4 ">Project</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4 h-5/6">
            {projects.map((project, index) => (
              <Card
                title={project.title ?? ""}
                techs={project.techs ?? []}
                desc={project.desc ?? ""}
                href={project.href ?? ""}
                src={project.img.src ?? ""}
                alt={project.img.alt ?? ""}
                key={index}
              />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-4"
          >
            <a
              href="https://github.com/FarelNandaS?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 bg-darker text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-opacity-90 hover:scale-105 transition-all duration-300 border border-white/10"
            >
              <span>Lihat Proyek Lainnya di GitHub</span>

              {/* Icon GitHub Mini */}
              <img
                src="https://skillicons.dev/icons?i=github"
                alt="GitHub"
                className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300"
              />

              {/* Icon Panah Memantul ke Kanan */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </a>
          </motion.div>
        </section>

        <section
          className="min-h-[110vh] bg-darker gap-8 p-4 flex flex-col justify-center items-center"
          id="pengalaman"
        >
          <h3 className="font-bold text-3xl mt-4 ">Pengalaman</h3>
          <div className="flex flex-col gap-4">
            {experiances.map((expe, i) => (
              <LongCard
                src={expe.img.src}
                title={expe.title}
                desc={expe.desc}
                key={i}
              />
            ))}
          </div>
        </section>

        <section className="py-4 max-w-full mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="my-4"
          >
            <h2 className="text-2xl font-bold mb-6">Dokumentasi Pengalaman</h2>

            <Swiper {...swiperAutoConfig} className="swiper-linear-scroll pb-6">
              {fotoPengalaman.map((item, index) => (
                <SwiperSlide key={index}>
                  <div
                    className="relative h-60 w-full rounded-xl overflow-hidden cursor-pointer group shadow-md"
                    onClick={() => setActiveModalImg(item)}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="my-4"
          >
            <h2 className="text-2xl font-bold mb-6">Sertifikat</h2>

            <Swiper {...swiperAutoConfig} className="swiper-linear-scroll pb-6">
              {sertifikat.map((item, index) => (
                <SwiperSlide key={index}>
                  <div
                    className="relative h-60 w-full rounded-xl overflow-hidden cursor-pointer group shadow-md"
                    onClick={() => setActiveModalImg(item)}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          <AnimatePresence>
            {activeModalImg && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/80 flex flex-col items-center justify-center p-4 backdrop-blur-sm"
                onClick={() => setActiveModalImg(null)}
              >
                <button
                  className="absolute top-4 right-4 text-white text-4xl"
                  onClick={() => setActiveModalImg(null)}
                >
                  &times;
                </button>
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="relative max-w-[85vw] max-h-[85vh] w-full h-[85vh]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={activeModalImg.src}
                    alt={activeModalImg.title}
                    fill
                    className="object-contain"
                    priority
                  />
                </motion.div>
                <p className="text-white mt-4 text-base font-medium">
                  {activeModalImg.title}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <footer className="w-full bg-base-300 border-t border-base-200 text-base-content mt-20">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-base-200/50">
              <div className="space-y-3">
                <h3 className="font-bold text-lg tracking-wide">
                  Farel Nanda S.
                </h3>
                <p className="text-sm text-base-content/70 max-w-xs">
                  Junior Web Programmer yang berfokus pada pembangunan aplikasi
                  web modern dan interaktif.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-sm uppercase tracking-wider">
                  Navigasi
                </h4>
                <ul className="space-y-2 text-sm text-base-content/80">
                  {navLinks.map((link, i) => (
                    <li>
                      <Link
                        href={link.href}
                        className="hover:text-primary transition-colors"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-sm uppercase tracking-wider">
                  Mari Terhubung
                </h4>
                <p className="text-sm text-base-content/70">
                  Selalu terbuka untuk peluang magang, proyek, atau kolaborasi.
                </p>

                <div className="flex space-x-4 pt-2">
                  <a
                    href="https://github.com/farelnandas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-transform hover:-translate-y-1 text-xl"
                  >
                    <img
                      src="https://skillicons.dev/icons?i=github"
                      alt="github"
                      width={40}
                      height={40}
                      loading="lazy"
                    />
                  </a>
                  <a
                    href="https://instagram.com/farelnandas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-transform hover:-translate-y-1 text-xl"
                  >
                    <img
                      src="https://skillicons.dev/icons?i=instagram"
                      alt="instagram"
                      width={40}
                      height={40}
                      loading="lazy"
                    />
                  </a>
                  <a
                    href="https://linkedin.com/in/farel-nanda-setiawan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-transform hover:-translate-y-1 text-xl"
                  >
                    <img
                      src="https://skillicons.dev/icons?i=linkedin"
                      alt="linkedin"
                      width={40}
                      height={40}
                      loading="lazy"
                    />
                  </a>
                  <a
                    href="mailto:farelnanda11@gmail.com"
                    className="hover:text-primary transition-transform hover:-translate-y-1 text-xl"
                  >
                    <img
                      src="https://skillicons.dev/icons?i=gmail"
                      alt="email"
                      width={40}
                      height={40}
                      loading="lazy"
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-base-content/60 gap-4">
              <p>
                &copy; {new Date().getFullYear()} Farel Nanda Setiawan. All
                rights reserved.
              </p>
              <p className="flex items-center gap-1">
                Built with{" "}
                <span className="text-secondary font-medium">Next.js</span> &{" "}
                <span className="text-secondary font-medium">Tailwind CSS</span>
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
