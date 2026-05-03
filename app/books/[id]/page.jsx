"use client";

import { useSession } from "@/lib/auth-client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, use } from "react";
import booksData from "@/data/books.json";
import { ArrowLeft, BookMarked, User, Hash } from "lucide-react";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";

export default function BookDetails({ params }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;
  const [book, setBook] = useState(null);

  useEffect(() => {
    const foundBook = booksData.find(b => b.id === id);
    setBook(foundBook);
  }, [id]);

  useEffect(() => {
    if (!isPending && !session) {
      toast.error("You must be logged in to view book details.");
      router.push("/login");
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  if (!book) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold mb-4">Book not found</h2>
        <Link href="/books" className="btn btn-primary">Back to Books</Link>
      </div>
    );
  }

  const handleBorrow = () => {
    if (book.available_quantity > 0) {
      toast.success(`You have successfully borrowed "${book.title}"!`);
    } else {
      toast.error("Sorry, this book is currently out of stock.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Toaster position="top-center" />
      <Link href="/books" className="btn btn-ghost mb-8 -ml-4">
        <ArrowLeft size={20} /> Back to Collection
      </Link>

      <div className="card lg:card-side bg-base-100 shadow-xl border border-base-300">
        <figure className="lg:w-2/5 bg-base-200 p-8">
          <img
            className="rounded-xl shadow-lg w-full max-w-sm object-cover"
            src={book.image_url}
            alt={book.title}
          />
        </figure>
        
        <div className="card-body lg:w-3/5 p-8 md:p-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="badge badge-primary badge-lg font-semibold">{book.category}</div>
            <div className={`badge badge-lg ${book.available_quantity > 0 ? "badge-success text-success-content" : "badge-error text-error-content"}`}>
              {book.available_quantity > 0 ? `${book.available_quantity} copies left` : "Out of Stock"}
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{book.title}</h1>
          
          <div className="flex flex-wrap items-center gap-6 text-base-content/70 mb-6 border-b border-base-200 pb-6">
            <div className="flex items-center gap-2">
              <User size={20} className="text-primary" />
              <span className="text-lg">{book.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Hash size={20} className="text-primary" />
              <span className="text-lg">ID: {book.id}</span>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-semibold mb-3">Description</h3>
            <p className="text-lg text-base-content/80 leading-relaxed">
              {book.description}
            </p>
          </div>

          <div className="card-actions mt-auto">
            <button 
              className="btn btn-primary btn-lg w-full md:w-auto font-bold px-10"
              onClick={handleBorrow}
              disabled={book.available_quantity === 0}
            >
              <BookMarked size={24} /> Borrow This Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
