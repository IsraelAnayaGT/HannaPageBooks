import React from "react";
import "./booksection.css";

interface BooksSectionProps {
  title: string;
  books: { url: string; image: string; title: string }[];
  url?: string;
}

const BooksSection: React.FC<BooksSectionProps> = ({ title, books }) => {
  return (
    <section className="w-full flex flex-col items-center justify-center">
      <div className="text-center mb-4">
        <h2 className="text-3xl font-semibol mybooks">{title}</h2>
      </div>
      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6">
        {books.map((book, index) => (
          <a className="cursor-pointer" href={book.url} key={index}>
            <img
              className="w-24 sm:w-32 md:w-48 lg:w-64 xl:w-72 h-auto object-cover rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:animate-pulse"
              src={book.image}
              alt={book.title}
            />
          </a>
        ))}
      </div>
    </section>
  );
};

export default BooksSection;
