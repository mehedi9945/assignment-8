"use client";

import { useState, useMemo } from "react";
import { Search, FilterX } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import booksData from "@/data/books.json";

export default function AllBooks() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Story", "Tech", "Science"];

  const filteredBooks = useMemo(() => {
    return booksData.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Search Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-6">Explore Our Collection</h1>
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" size={20} />
          <input
            type="text"
            placeholder="Search books by title..."
            className="input input-bordered input-lg w-full pl-12 bg-base-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Category Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-24 bg-base-200 rounded-2xl p-6 border border-base-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Categories</h3>
              {selectedCategory !== "All" && (
                <button className="btn btn-sm btn-ghost text-error" onClick={() => setSelectedCategory("All")}>
                  <FilterX size={16} />
                </button>
              )}
            </div>
            <div className="flex flex-col gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`btn justify-start ${selectedCategory === category ? "btn-primary" : "btn-ghost"}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Book Grid */}
        <div className="flex-1">
          {filteredBooks.length === 0 ? (
            <div className="text-center py-20 bg-base-200 rounded-2xl border border-dashed border-base-300">
              <p className="text-2xl font-semibold mb-2">No books found</p>
              <p className="text-base-content/60">Try adjusting your search or category filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book, index) => (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <div className="card bg-base-100 shadow-xl h-full border border-base-200 hover:border-primary/50 transition-colors">
                    <figure className="h-[250px] overflow-hidden">
                      <img src={book.image_url} alt={book.title} className="w-full h-full object-cover" />
                    </figure>
                    <div className="card-body p-5">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h3 className="card-title text-lg line-clamp-1">{book.title}</h3>
                        <div className="badge badge-secondary whitespace-nowrap">{book.category}</div>
                      </div>
                      <div className="card-actions justify-end mt-auto pt-4">
                        <Link href={`/books/${book.id}`} className="btn btn-primary w-full">
                          Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
