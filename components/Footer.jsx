import { MessageCircle, Globe, Share2, Mail, BookOpen } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer p-10 bg-base-400 text-base-content border-t border-base-300 mt-auto grid grid-cols-1 md:grid-cols-4 gap-10">
      <aside>
        <div className="flex items-center gap-2 text-primary mb-2">
          <BookOpen size={32} />
          <h2 className="text-2xl font-bold text-base-content">Mango Library</h2>
        </div>
        <p className="max-w-xs">
          A seamless and modern web application designed to digitize the traditional library experience.
        </p>
      </aside> 
      <nav>
        <header className="footer-title">Quick Links</header> 
        <Link href="/" className="link link-hover">Home</Link>
        <Link href="/books" className="link link-hover">All Books</Link>
        <Link href="/login" className="link link-hover">Login</Link>
      </nav> 
      <nav>
        <header className="footer-title">Contact Us</header> 
        <span className="link link-hover">support@mangolibrary.com</span>
        <span className="link link-hover">+1 (555) 123-4567</span>
        <span className="link link-hover">123 Reading Lane, Book City</span>
      </nav> 
      <nav>
        <header className="footer-title">Follow Us</header> 
        <div className="grid grid-flow-col gap-4">
          <a className="hover:text-primary transition-colors cursor-pointer"><MessageCircle size={24} /></a>
          <a className="hover:text-primary transition-colors cursor-pointer"><Globe size={24} /></a>
          <a className="hover:text-primary transition-colors cursor-pointer"><Share2 size={24} /></a>
          <a className="hover:text-primary transition-colors cursor-pointer"><Mail size={24} /></a>
        </div>
      </nav>
    </footer>
  );
}
