// Create a single book 
let book = { 
id: 1, 
title: " "Harry Potter ", 
author: " J.K. Rowling ", 
year:1997, 
isAvailable: true 
}; 
console.log("Book Title:", book.title); 
console.log("Author:", book.author); 
console.log("Available:", book.isAvailable);
javascript 
let library = [ 
    { 
        id: 1, 
        title: "Harry Potter", 
        author: "J.K. Rowling", 
        year: 1997, 
        isAvailable: true 
    }, 
    { 
        id: 2, 
        title: "The Hobbit", 
        author: "J.R.R. Tolkien", 
        year: 1937, 
        isAvailable: true 
    }, 
]; 
console.log("Total books:", library.length); 
console.log("\nFirst book:", library[0].title); 
console.log("Second book:", library[1].title); 
let library = [  
{ id: 1, title: "Harry Potter", author: "J.K. Rowling", year: 1997, isAvailable: true }, 
{ id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, isAvailable: true },]; 
 
function displayAllBooks() { 
    console.log("\n=== Library Books ==="); 
    for (let i = 0; i < library.length; i++) { 
        let book = library[i]; 
        let status = book.isAvailable ? "Available" : "Borrowed"; 
        console.log(`${book.id}. "${book.title}" by ${book.author} (${book.year}) - 
${status}`); 
    } 
} 
displayAllBooks(); 
function addBook(title, author, year) { 
    let newBook = { 
        id: library.length + 1, 
        title: title, 
        author: author, 
        year: year, 
        isAvailable: true 
    }; 
    library.push(newBook); 
    console.log(`\n✓ Added: "${title}" by ${author}`); 
}
function searchBook(title) { 
    let found = null; 
    for (let i = 0; i < library.length; i++) { 
        if (library[i].title.toLowerCase() === title.toLowerCase()) { 
            found = library[i]; 
            break; 
        } 
    } 
if (found) { 
  console.log(`${found.title} - ${found.isAvailable ? "Available" : "Borrowed"}`); 
} else { 
  console.log("Book not found"); } }
  function showAvailableBooks() { 
  library 
    .filter(b => b.isAvailable) 
    .forEach(b => console.log(b.title)); 
} 
 
function showBorrowedBooks() { 
  library 
    .filter(b => !b.isAvailable) 
    .forEach(b => console.log(b.title)); 
}
function deleteBook(bookId) { 
  const index = library.findIndex(b => b.id === bookId); 
  if (index === -1) return; 
  library.splice(index, 1); 
} 