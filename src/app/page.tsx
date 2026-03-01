"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  GraduationCap,
  BookOpen,
  Building2,
  Phone,
  Mail,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Quote,
  ExternalLink,
} from "lucide-react"

/* Unsplash images */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
  about: "https://images.unsplash.com/photo-1523050854058-8dfc10c0a7ad?auto=format&fit=crop&w=800&q=80",
  successStories: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
  accomplishments: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
  campusLife: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=600&q=80",
  event1: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=400&q=80",
  event2: "https://images.unsplash.com/photo-1509062522246-375793792281?auto=format&fit=crop&w=400&q=80",
  event3: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=400&q=80",
}

const HERO_QUOTES = [
  { text: "Learn. Heal. Inspire", author: "MISH" },
  { text: "WHERE HEARING MEETS HOPE", author: "MISH" },
  { text: "Empowering Communication", author: "MISH" },
]

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [quoteIndex, setQuoteIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setQuoteIndex((i) => (i + 1) % HERO_QUOTES.length)
    }, 4500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="min-h-screen bg-[#f5f2f0] text-slate-900 antialiased">
      {/* Top bar - MISH style: maroon */}
      <div className="mish-bg-top border-b border-[#5c2226] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <a href="tel:+919100072758" className="flex items-center gap-1.5 hover:text-[#f0e0a0]">
              <Phone className="h-4 w-4" />
              +91 9100-072-758
            </a>
            <a href="mailto:admin@mish.in" className="flex items-center gap-1.5 hover:text-[#f0e0a0]">
              <Mail className="h-4 w-4" />
              admin@mish.in
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-white/80 sm:inline">Admissions open 2025-26</span>
            <Link
              href="/login"
              className="font-medium text-[#e8d48a] hover:text-[#f0e0a0]"
            >
              Parent / Student Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation - MISH style: white bar, maroon accents */}
      <header className="sticky top-0 z-50 border-b-2 border-[#7c2d32]/20 bg-white shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7c2d32]">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-lg font-bold text-[#5c2226] sm:text-xl">
              MISH
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <div className="relative group">
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#7c2d32]">
                About <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute left-0 top-full hidden min-w-[180px] rounded-md border border-slate-200 bg-white py-1 shadow-lg group-hover:block">
                <a href="#about" className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#fdf8f0] hover:text-[#7c2d32]">About Us</a>
                <a href="#vision" className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#fdf8f0] hover:text-[#7c2d32]">Vision & Mission</a>
                <a href="#about" className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#fdf8f0] hover:text-[#7c2d32]">Faculty</a>
              </div>
            </div>
            <div className="relative group">
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#7c2d32]">
                Academics <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute left-0 top-full hidden min-w-[200px] rounded-md border border-slate-200 bg-white py-1 shadow-lg group-hover:block">
                <a href="#programs" className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#fdf8f0] hover:text-[#7c2d32]">Courses Offered</a>
                <a href="#admissions" className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#fdf8f0] hover:text-[#7c2d32]">Admission Policy</a>
                <a href="#admissions" className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#fdf8f0] hover:text-[#7c2d32]">Fee Particulars</a>
              </div>
            </div>
            <a href="#departments" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#7c2d32]">Departments</a>
            <a href="#about" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#7c2d32]">R & D</a>
            <a href="#campus" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#7c2d32]">Facilities</a>
            <a href="#events" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#7c2d32]">Events</a>
            <a href="#contact" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#7c2d32]">Contact Us</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-lg bg-[#7c2d32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5c2226] sm:inline-flex"
            >
              Login
            </Link>
            <button
              type="button"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              <a href="#about" className="rounded px-3 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#programs" className="rounded px-3 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>Academics</a>
              <a href="#departments" className="rounded px-3 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>Departments</a>
              <a href="#campus" className="rounded px-3 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>Facilities</a>
              <a href="#events" className="rounded px-3 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>Events</a>
              <a href="#contact" className="rounded px-3 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              <Link href="/login" className="rounded px-3 py-2 text-sm font-semibold text-[#7c2d32]" onClick={() => setMobileMenuOpen(false)}>Login</Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero - MISH style: maroon/gold quote + Welcome */}
      <section className="relative overflow-hidden border-b-2 border-[#7c2d32]/30 bg-gradient-to-b from-[#fdf8f0] to-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%237c2d32\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-6 flex items-center gap-2 text-[#7c2d32]">
                <Quote className="h-8 w-8" />
                <p className="landing-serif text-xl font-semibold sm:text-2xl text-[#5c2226]">
                  {HERO_QUOTES[quoteIndex].text}
                </p>
              </div>
              <h1 className="landing-serif text-3xl font-bold tracking-tight text-[#5c2226] sm:text-4xl lg:text-5xl">
                Welcome to MAA Institute of Speech and Hearing
              </h1>
              <p className="mt-4 text-lg text-slate-600">
                Your journey to becoming a skilled hearing & speech professional starts now. Accredited courses, expert faculty, and hands-on training for your future.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7c2d32] px-5 py-2.5 font-semibold text-white shadow hover:bg-[#5c2226]"
                >
                  Apply Now <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#programs" className="inline-flex items-center gap-2 rounded-lg border-2 border-[#7c2d32] bg-white px-5 py-2.5 font-semibold text-[#7c2d32] hover:bg-[#fdf8f0]">
                  View Courses
                </a>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-xl ring-1 ring-slate-200/50">
                <Image
                  src={IMAGES.hero}
                  alt="MISH Campus"
                  fill
                  className="object-cover"
                  sizes="50vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome to MISH - MISH style intro */}
      <section id="about" className="border-b border-slate-200/60 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="landing-serif mish-heading-underline text-3xl font-bold text-[#5c2226] sm:text-4xl">
            Welcome to MAA Institute of Speech and Hearing
          </h2>
          <p className="mt-6 max-w-4xl text-slate-600 leading-relaxed">
            Education is, without doubt, the single largest factor that shapes the destiny of a nation. It is the bringing together of the head, the heart and the mind, thereby developing an all round personality.
          </p>
          <p className="mt-4 max-w-4xl text-slate-600 leading-relaxed">
            MAA Institute of Speech and Hearing (MISH) is a comprehensive multi-purpose institute focusing on the identification, intervention, rehabilitation and education of individuals with speech and hearing disorders. MISH was established in the year 2019 offering the undergraduate program (Bachelors of Audiology & Speech Language Pathology - BASLP). We are equipped and geared to take on the responsibility of providing the student community with technical education on par with the latest advances in the field in a committed academic ambience.
          </p>
          <Link href="#programs" className="mt-6 inline-flex items-center gap-1 font-semibold text-[#7c2d32] hover:text-[#5c2226]">
            Read more <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Why Join MISH? - MISH style */}
      <section className="border-b border-slate-200/60 bg-[#fdf8f0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="landing-serif mish-heading-underline text-3xl font-bold text-[#5c2226] sm:text-4xl">
                Why Join MISH?
              </h2>
              <p className="mt-4 text-slate-600">
                MISH is equipped and geared up to take on the responsibility of providing exceptional quality technical education, assimilating the latest developments in an ambience committed to achieve academic excellence. With exceptional performance we have been getting strong placements and outcomes right from the start.
              </p>
              <ul className="mt-8 space-y-3 text-slate-700">
                {[
                  "Expert team dedicated to medical and academic excellence",
                  "State-of-the-art facilities and cutting-edge diagnostic and treatment solutions",
                  "Research & Innovation through impactful clinical and academic research",
                  "100% of students get employed immediately after graduation",
                  "Practical, project-based learning with real-world clinical experience",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c2d32]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="#admissions" className="mt-6 inline-flex items-center gap-1 font-semibold text-[#7c2d32] hover:text-[#5c2226]">
                Read more <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg ring-1 ring-slate-200/50 lg:aspect-auto lg:min-h-[300px]">
              <Image
                src={IMAGES.about}
                alt="MISH Institute"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three cards - Success Stories, Accomplishments, Campus Life (MISH style) */}
      <section className="border-b border-slate-200/60 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { title: "Success Stories", desc: "Alumni testimonials and career outcomes.", src: IMAGES.successStories, href: "#about" },
              { title: "Accomplishments", desc: "Rankings, awards and recognitions.", src: IMAGES.accomplishments, href: "#about" },
              { title: "Campus Life", desc: "Infrastructure, library, auditorium, sports.", src: IMAGES.campusLife, href: "#campus" },
            ].map((card) => (
              <a
                key={card.title}
                href={card.href}
                className="group overflow-hidden rounded-lg border-2 border-slate-200 bg-white shadow-sm transition hover:border-[#7c2d32] hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    className="object-cover transition group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5c2226]/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-semibold text-white drop-shadow">{card.title}</h3>
                    <p className="mt-1 text-sm text-[#e8d48a]">Read more</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission - MISH content */}
      <section id="vision" className="border-b border-slate-200/60 bg-[#fdf8f0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="landing-serif mish-heading-underline text-3xl font-bold text-[#5c2226] sm:text-4xl">
            Vision & Mission
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div className="rounded-lg border-2 border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-[#5c2226]">Our Vision</h3>
              <p className="mt-3 text-slate-600">
                To be a global centre of excellence in healthcare, research, and education - driving innovation, empowering communities, and transforming lives through compassion and care.
              </p>
            </div>
            <div className="rounded-lg border-2 border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-[#5c2226]">Our Mission</h3>
              <p className="mt-3 text-slate-600">
                To deliver accessible, high-quality healthcare, advance impactful research, and educate future professionals who create lasting change through innovation, compassion, and care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses - MISH: BASLP, PGDEI, M.Sc. Audiology */}
      <section id="programs" className="border-b border-slate-200/60 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="landing-serif mish-heading-underline text-3xl font-bold text-[#5c2226] sm:text-4xl">
            Academic Programs
          </h2>
          <p className="mt-4 max-w-2xl text-slate-600">
            Recognized courses in Audiology and Speech Language Pathology. Admissions open 2025-26 for BASLP, PGDEI, M.Sc. Audiology.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              { title: "BASLP", full: "Bachelor in Audiology and Speech Language Pathology", desc: "Undergraduate program in identification, intervention and rehabilitation of speech and hearing disorders." },
              { title: "PGDEI", full: "Post Graduate Diploma in Early Intervention", desc: "Specialized diploma for early intervention in communication disorders." },
              { title: "M.Sc. Audiology", full: "Master of Science in Audiology", desc: "Postgraduate specialization in clinical audiology and hearing sciences." },
            ].map((prog) => (
              <div key={prog.title} className="rounded-lg border-2 border-slate-200 bg-[#fdf8f0] p-6 hover:border-[#7c2d32]/50">
                <h3 className="font-semibold text-[#5c2226]">{prog.title}</h3>
                <p className="mt-1 text-sm font-medium text-[#7c2d32]">{prog.full}</p>
                <p className="mt-3 text-sm text-slate-600">{prog.desc}</p>
                <Link href="#admissions" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#7c2d32] hover:text-[#5c2226]">
                  View more <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments - MISH */}
      <section id="departments" className="border-b border-slate-200/60 bg-[#fdf8f0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="landing-serif mish-heading-underline text-3xl font-bold text-[#5c2226] sm:text-4xl">
            Departments
          </h2>
          <p className="mt-4 text-slate-600">
            Limitless learning, more possibilities.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Department of Audiology",
              "Department of Cochlear Implant",
              "Department of Early Intervention",
              "Department of Hearing & Hearing Science",
            ].map((dept) => (
              <div key={dept} className="rounded-lg border-2 border-slate-200 bg-white p-5 hover:border-[#7c2d32]/50">
                <h3 className="font-semibold text-[#5c2226]">{dept}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Facilities - MISH */}
      <section id="campus" className="border-b border-slate-200/60 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="landing-serif mish-heading-underline text-3xl font-bold text-[#5c2226] sm:text-4xl">
            Campus Facilities
          </h2>
          <p className="mt-4 text-slate-600">
            Building a vibrant community of creative and accomplished people.
          </p>
          <ul className="mt-8 space-y-4 text-slate-700">
            <li className="flex items-center gap-3"><Building2 className="h-5 w-5 text-[#7c2d32] shrink-0" /> Infrastructure – Located within MAA ENT Hospitals for real-time clinical exposure</li>
            <li className="flex items-center gap-3"><BookOpen className="h-5 w-5 text-[#7c2d32] shrink-0" /> Library – Curated resources for audiology and speech-language pathology</li>
            <li className="flex items-center gap-3"><GraduationCap className="h-5 w-5 text-[#7c2d32] shrink-0" /> Auditorium, Cafeteria, Sports & Games</li>
          </ul>
        </div>
      </section>

      {/* Admissions */}
      <section id="admissions" className="border-b border-slate-200/60 bg-[#fdf8f0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="landing-serif mish-heading-underline text-3xl font-bold text-[#5c2226] sm:text-4xl">
            Admissions
          </h2>
          <p className="mt-4 text-slate-600">
            Admissions open 2025-26 for BASLP, PGDEI, M.Sc. Audiology. Eligibility, application process and fee particulars available on request.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-[#7c2d32] hover:text-[#5c2226]"
          >
            Apply via College Portal <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* News and Events - MISH style: date badge left, content right */}
      <section id="events" className="border-b border-slate-200/60 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="landing-serif mish-heading-underline text-3xl font-bold text-[#5c2226] sm:text-4xl">
            News and Events
          </h2>
          <p className="mt-4 text-slate-600">
            Latest announcements, workshops and achievements.
          </p>
          <div className="mt-8 space-y-4">
            {[
              { title: "World Audiologist Day Celebrations at MAA Hospitals", date: "10/10/2025", badge: "10 Oct" },
              { title: "MANOGNA - Suicide Prevention Awareness Program", date: "20/09/2025", badge: "20 Sep" },
              { title: "Basic Education & Literacy - Elocution & Essay Competition", date: "13/09/2025", badge: "13 Sep" },
              { title: "COSMI Workshop 2025 - Comprehensive Sensory Motor Intervention", date: "26/07/2025", badge: "26 Jul" },
            ].map((event) => (
              <div key={event.title} className="flex flex-wrap items-stretch gap-4 rounded-lg border-2 border-slate-200 bg-[#fdf8f0] overflow-hidden sm:flex-nowrap">
                <div className="flex w-20 shrink-0 flex-col items-center justify-center bg-[#7c2d32] py-3 text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider">{event.badge.split(" ")[1]}</span>
                  <span className="text-2xl font-bold leading-none">{event.badge.split(" ")[0]}</span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 p-4">
                  <p className="font-medium text-[#5c2226]">{event.title}</p>
                  <p className="text-sm text-slate-500">{event.date}</p>
                </div>
                <div className="flex items-center p-4">
                  <a href="#" className="text-sm font-semibold text-[#7c2d32] hover:text-[#5c2226]">View Details</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by 600+ students - MISH style maroon band */}
      <section className="border-b border-[#5c2226] bg-[#6b1e2a] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="landing-serif text-2xl font-bold text-white sm:text-3xl">
            Trusted by over 600+ students
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/90">
            Join our community of students helping you succeed. Students, Faculty & Admin can sign in to the College Management System for courses, grades, fees and more.
          </p>
          <Link
            href="/login"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#c9a227] px-6 py-3 font-semibold text-[#5c2226] hover:bg-[#e8d48a]"
          >
            Open College Portal
          </Link>
        </div>
      </section>

      {/* Address & Quick Links - MISH style footer content */}
      <section id="contact" className="border-b border-slate-200/60 bg-[#fdf8f0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="landing-serif mish-heading-underline text-3xl font-bold text-[#5c2226] sm:text-4xl">
            Reach Us
          </h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="font-semibold text-[#5c2226]">MAA Institute of Speech and Hearing</p>
              <p className="mt-2 text-slate-600">Located within MAA ENT Hospitals premises, Hyderabad.</p>
              <div className="mt-4 flex flex-col gap-1 text-slate-600">
                <a href="tel:+919100072758" className="flex items-center gap-2 hover:text-[#7c2d32]">+91 9100-072-758</a>
                <a href="mailto:admin@mish.in" className="flex items-center gap-2 hover:text-[#7c2d32]">admin@mish.in</a>
                <a href="https://mish.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#7c2d32]">www.mish.in <ExternalLink className="h-4 w-4" /></a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-[#5c2226]">Quick Links</h3>
              <ul className="mt-3 space-y-2 text-slate-600">
                <li><a href="#events" className="hover:text-[#7c2d32]">Latest News</a></li>
                <li><a href="#departments" className="hover:text-[#7c2d32]">Departments</a></li>
                <li><a href="#vision" className="hover:text-[#7c2d32]">Vision and Mission</a></li>
                <li><a href="#programs" className="hover:text-[#7c2d32]">Rules and Regulations</a></li>
                <li><Link href="/login" className="text-[#7c2d32] hover:text-[#5c2226]">College Portal / Login</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-[#5c2226]">Facilities</h3>
              <ul className="mt-3 space-y-2 text-slate-600">
                <li><a href="#campus" className="hover:text-[#7c2d32]">Infrastructure</a></li>
                <li><a href="#campus" className="hover:text-[#7c2d32]">Library</a></li>
                <li><a href="#campus" className="hover:text-[#7c2d32]">Cafeteria</a></li>
                <li><a href="#campus" className="hover:text-[#7c2d32]">Auditorium</a></li>
                <li><a href="#campus" className="hover:text-[#7c2d32]">Sports & Games</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - MISH style: dark maroon, gold links */}
      <footer className="bg-[#4a1520] py-12 text-white/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#7c2d32]">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold text-white">MAA Institute of Speech and Hearing (MISH)</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <a href="#about" className="hover:text-[#e8d48a]">About</a>
              <a href="#programs" className="hover:text-[#e8d48a]">Academics</a>
              <a href="#departments" className="hover:text-[#e8d48a]">Departments</a>
              <a href="#campus" className="hover:text-[#e8d48a]">Facilities</a>
              <a href="#events" className="hover:text-[#e8d48a]">Events</a>
              <a href="#contact" className="hover:text-[#e8d48a]">Contact</a>
              <Link href="/login" className="font-medium text-[#e8d48a] hover:text-[#f0e0a0]">College Portal</Link>
            </div>
          </div>
          <div className="mt-8 border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>Copyright © MAA Institute of Speech and Hearing {new Date().getFullYear()}. All rights reserved.</p>
            <p className="mt-2">
              <a href="#" className="hover:text-[#e8d48a]">Privacy Policy</a>
              <span className="mx-2">·</span>
              <a href="#" className="hover:text-[#e8d48a]">Terms & Conditions</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
