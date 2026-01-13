import React, { useEffect, useState } from 'react';
import Book from './Book';

const Books = () => {
  const [Books, setBooks] = useState([]);


useEffect(() => {
  fetch('/bookdata.json')
    .then(res => res.json())
    .then(data => {setBooks(data);
    
    //   console.log("Books", data);

    });
}, []);



  return (
    <div>

      <h1>Books</h1>


      <div className='grid grid-cols-3 gap-3 mt-5'>
         {
        Books.map(book=><Book key={book.bookId}
            book={book}></Book>
        )
      }

      </div>

     
    </div>
  );
};

export default Books;
