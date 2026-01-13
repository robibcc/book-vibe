import React from 'react';
import { FaRegStar } from "react-icons/fa";
import { Link } from 'react-router';

const Book = ({ book }) => {
  console.log('book', book);

  return (
  <Link  to ={'/book/${book.bookId}'}>
    <div className="flex justify-center gap-3 flex-wrap mt-5 text-2xl">
      
      
      <figure>
        <img
          className="w-100 h-100 object-cover"
          src={book.image}
          alt={book.bookName}
        />
      </figure>

      <div className="p-4 flex flex-col gap-2 ">
         
        <div className="flex flex-wrap gap-2 justify-start">
          {book.tags.map(tag => (
            <span
              key={tag}
              className="bg-gray-500 text-white text-xs px-2 py-1 rounded-full">
            
              {tag}
            </span>
          ))}
        </div>

        <h2 className="text-lg font-semibold mt-2">{book.bookName}</h2>

        <p className="text-sm text-yellow-500">Author: {book.author}</p>

        <div className="flex justify-between items-center mt-2">
          <p className="text-sm text-red-500">{book.category}</p>
          <FaRegStar className="text-yellow-500" />
        </div>

        
        <div className="card-actions justify-end mt-2">
         
        </div>

      </div>
    </div>
  </Link>
  );
};

export default Book;
