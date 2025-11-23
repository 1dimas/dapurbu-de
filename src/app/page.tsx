"use client";

import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import { Star, ShoppingCart, Phone, Mail, MapPin, MessageSquare, Leaf, Menu } from 'lucide-react';
import React, { useState } from 'react'; // Import useState for mobile menu

// --- DATA DUMMY ---
const products = [
  {
    name: 'Nastar Original Premium',
    description: 'Selai nanas asli yang manis dan sedikit asam, dibalut adonan kue yang lembut dan lumer di mulut.',
    price: 'Rp 85.000',
    image: '/images/nastar.jpeg',
  },
  {
    name: 'Nastar Keju Spesial',
    description: 'Perpaduan klasik nastar dengan taburan keju cheddar premium yang gurih, menciptakan rasa yang seimbang.',
    price: 'Rp 95.000',
    image: '/images/nas.jpeg',
  },
];

const testimonials = [
  {
    name: 'Ibu Amelia',
    quote: 'Nastarnya benar-benar seenak itu! Selainya terasa buah nanas asli, bukan sekadar pemanis. Anak-anak suka sekali.',
    stars: 5,
  },
  {
    name: 'Bapak Rahman',
    quote: 'Kualitasnya premium. Cocok sekali untuk hantaran Lebaran atau cemilan saat kumpul keluarga. Kemasannya juga cantik.',
    stars: 5,
  },
  {
    name: 'Jessica',
    quote: 'Nastar kejunya juara! Gurih dan manisnya pas. Pengirimannya juga cepat dan aman. Pasti akan pesan lagi.',
    stars: 5,
  },
];

// --- KOMPONEN HALAMAN ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { href: "#hero", label: "Beranda" },
    { href: "#produk", label: "Produk" },
    { href: "#testimonials", label: "Testimoni" },
    { href: "#kontak", label: "Hubungi Kami" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#hero" className="flex items-center text-2xl font-bold text-amber-800">
          <Leaf className="w-7 h-7 mr-2 text-amber-600" />
          Dapur Bu De
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map(link => (
            <a key={link.label} href={link.href} className="text-base font-medium text-stone-700 hover:text-amber-600 transition-colors duration-300">
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-stone-700 hover:text-amber-600 focus:outline-none" aria-label="Buka menu">
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md pb-4 border-t border-stone-200">
          {navLinks.map(link => (
            <a key={link.label} href={link.href} onClick={() => setIsOpen(false)} className="block px-6 py-3 text-lg font-medium text-stone-700 hover:bg-amber-50 transition-colors duration-300">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};


const HeroSection = () => (
  <section id="hero" className="relative min-h-screen flex items-center justify-center text-center bg-cream-100 overflow-hidden scroll-mt-24">
    <div className="absolute inset-0 bg-gradient-to-b from-amber-50 via-cream-50 to-stone-50 z-0"></div>
    <div className="relative z-10 p-6">
      <div className="inline-block p-3 mb-4 bg-amber-200/50 rounded-full">
        <Leaf className="w-10 h-10 text-amber-600" />
      </div>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-amber-900 tracking-tight">
        Nastar Premium, <span className="block md:inline">Lumer di Mulut.</span>
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg text-stone-600">
        Dibuat dengan bahan-bahan pilihan dan resep warisan keluarga, setiap gigitan nastar kami adalah pengalaman rasa yang tak terlupakan.
      </p>
      <div className="mt-10">
        <a
          href="#produk"
          className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-amber-500 rounded-full shadow-lg hover:bg-amber-600 transition-all duration-300 transform hover:scale-105"
        >
          <ShoppingCart className="w-5 h-5 mr-3" />
          Pesan Sekarang
        </a>
      </div>
    </div>
  </section>
);

const ProductCard = ({ name, description, price, image }: typeof products[0]) => (
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-2xl hover:-translate-y-2 group">
    <div className="relative h-56">
      <Image 
        src={image} 
        alt={name} 
        layout="fill" 
        className="object-cover transition-transform duration-500 group-hover:scale-110" 
      />
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-bold text-stone-800">{name}</h3>
      <p className="mt-3 text-stone-600">{description}</p>
      <p className="mt-5 text-2xl font-bold text-amber-600">{price}</p>
    </div>
  </div>
);


const ProductsSection = () => (
  <section id="produk" className="py-20 sm:py-28 bg-stone-50 scroll-mt-24">
    <div className="container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-amber-900">Kue Andalan Kami</h2>
        <p className="mt-4 text-lg text-stone-600">
          Setiap kue dibuat dengan cinta dan bahan baku kualitas terbaik untuk memastikan rasa yang sempurna di setiap gigitan.
        </p>
      </div>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        {products.map((product) => (
          <ProductCard key={product.name} {...product} />
        ))}
      </div>
    </div>
  </section>
);

const TestimonialCard = ({ name, quote, stars }: typeof testimonials[0]) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg h-full flex flex-col justify-between">
    <div>
      <div className="flex text-amber-400">
        {[...Array(stars)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-current" />
        ))}
      </div>
      <p className="mt-5 text-stone-600 italic">"{quote}"</p>
    </div>
    <p className="mt-6 font-bold text-stone-800 text-right">- {name}</p>
  </div>
);

const TestimonialsSection = () => (
  <section id="testimonials" className="py-20 sm:py-28 bg-cream-50 scroll-mt-24">
    <div className="container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-amber-900">Apa Kata Pelanggan Setia Kami</h2>
        <p className="mt-4 text-lg text-stone-600">
          Kami bangga dapat menyajikan kebahagiaan di setiap toples nastar.
        </p>
      </div>
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} {...testimonial} />
        ))}
      </div>
    </div>
  </section>
);

const ContactSection = () => (
    <section id="kontak" className="py-20 sm:py-28 bg-amber-50/70 scroll-mt-24">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-amber-900">Pesan Nastar Favoritmu!</h2>
        <p className="mt-4 text-lg text-stone-700 max-w-2xl mx-auto">
          Siap untuk merasakan kelezatan nastar premium kami? Hubungi kami melalui WhatsApp untuk pemesanan atau pertanyaan lebih lanjut.
        </p>
        <div className="mt-10">
          <a
            href="https://wa.me/6281234567890?text=Halo%2C%20saya%20tertarik%20untuk%20memesan%20nastar%20Dapur%20Bu%20De."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-green-500 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
          >
            <MessageSquare className="w-6 h-6 mr-3" />
            Hubungi via WhatsApp
          </a>
        </div>
        <div className="mt-16 text-stone-700">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-x-8 gap-y-4">
                <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-amber-700" />
                    <span>order@dapurbude.com</span>
                </div>
                <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-amber-700" />
                    <span>Jakarta Selatan, Indonesia</span>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
  

const Footer = () => (
  <footer className="bg-stone-800 text-stone-300 py-6">
    <div className="container mx-auto px-6 text-center text-sm">
      <p>&copy; {new Date().getFullYear()} Dapur Bu De. Semua Hak Cipta Dilindungi.</p>
      <p className="mt-2">Dibuat dengan ❤️ di Jakarta.</p>
    </div>
  </footer>
);


const HomePage: NextPage = () => {
  return (
    <div className="bg-stone-50 font-sans">
      <Head>
        <title>Dapur Bu De - Nastar Premium Rumahan</title>
        <meta name="description" content="Pesan Nastar premium buatan tangan dari Dapur Bu De. Kualitas terbaik dengan resep warisan, lumer di mulut." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main>
        <HeroSection />
        <ProductsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;