"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import booksData from "@/data/books.json";
import { Sparkles, ArrowRight, ShieldCheck, Clock, BookOpenCheck } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  
  useEffect(() => {
    setFeaturedBooks(booksData.slice(0, 4));
  }, []);

  return (
    <div className="min-h-screen">
      {/* Banner Section */}
      <section className="hero h-[600px] relative overflow-hidden" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1920)'}}>
        <div className="hero-overlay bg-base-400 bg-opacity-70"></div>
        <div className="hero-content text-center text-neutral-content z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-base-content"
          >
            <div className="badge badge-primary badge-lg mb-6 font-medium p-4">Welcome to Mango Library</div>
            <h1 className="mb-6 text-5xl md:text-7xl font-extrabold tracking-tight text-white">Find Your Next Read</h1>
            <p className="mb-10 text-xl text-white/80">
              Digitize your traditional library experience. Explore thousands of books across multiple categories and borrow them instantly.
            </p>
            <Link href="/books" className="btn btn-primary btn-lg font-bold">
              Browse Now <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="bg-primary text-primary-content py-3 overflow-hidden whitespace-nowrap relative flex items-center">
        <motion.div 
          className="flex gap-4 font-bold text-sm tracking-wider"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {Array(4).fill("New Arrivals: The Quantum Age | Special Discount on Memberships! | Read more, Learn more! | Discover new worlds in our Science Fiction collection | ").map((text, i) => (
            <span key={i} className="mx-4">{text}</span>
          ))}
        </motion.div>
      </div>

      {/* Featured Books */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Sparkles size={20} />
            <span className="font-semibold uppercase tracking-wider text-sm">Top Picks</span>
          </div>
          <h2 className="text-4xl font-bold text-center">Featured Books</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredBooks.map((book, index) => (
            <motion.div 
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="card bg-base-100 shadow-xl h-full border border-base-200 hover:-translate-y-2 transition-transform duration-300">
                <figure className="h-[300px] overflow-hidden">
                  <img src={book.image_url} alt={book.title} className="w-full h-full object-cover" />
                </figure>
                <div className="card-body p-6">
                  <div className="badge badge-secondary mb-2">{book.category}</div>
                  <h2 className="card-title text-lg line-clamp-1">{book.title}</h2>
                  <p className="text-sm text-base-content/60 mb-2">{book.author}</p>
                  <p className="text-sm line-clamp-2">{book.description}</p>
                  <div className="card-actions justify-end mt-4">
                    <Link href={`/books/${book.id}`} className="btn btn-primary w-full btn-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Extra Section 1: How It Works */}
      <section className="py-24 bg-base-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How Mango Library Works</h2>
            <p className="text-base-content/60 max-w-2xl mx-auto">Borrowing your favorite books has never been this easy and seamless.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { icon: BookOpenCheck, title: "1. Browse Collection", desc: "Explore our vast digital catalog of books spanning multiple genres." },
              { icon: ShieldCheck, title: "2. Secure Borrowing", desc: "Log in and securely borrow books with our modern authentication." },
              { icon: Clock, title: "3. Read Anytime", desc: "Access your borrowed books instantly from your profile." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                  <step.icon size={40} />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-base-content/70">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Section 2: Reader Testimonials (Swiper) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">What Our Readers Say</h2>
        
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          className="pb-12"
        >
          {[
            { name: "Alex Johnson", role: "Avid Reader", text: "Mango Library completely transformed how I access books. The interface is stunning and borrowing is instant!" },
            { name: "Maria Garcia", role: "Student", text: "I love the diverse collection. The search feature is fast, and the mobile responsiveness is perfect for reading on the go." },
            { name: "David Chen", role: "Tech Enthusiast", text: "A beautifully crafted platform. The Next.js performance really shows. Top-tier design and user experience." },
            { name: "Sarah Williams", role: "Teacher", text: "I recommend this platform to all my students. It's safe, secure, and incredibly easy to use." }
          ].map((testimonial, i) => (
            <SwiperSlide key={i}>
              <div className="card bg-base-100 border border-base-300 h-full">
                <div className="card-body">
                  <div className="flex gap-1 text-warning mb-4">
                    {Array(5).fill(0).map((_, j) => <Sparkles key={j} size={16} className="fill-current" />)}
                  </div>
                  <p className="text-lg italic mb-6">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="avatar placeholder">
                      <div className="bg-primary text-primary-content rounded-full w-12">
                        <span className="text-xl font-bold">{testimonial.name.charAt(0)}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-sm text-base-content/60">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </div>
  );
}
