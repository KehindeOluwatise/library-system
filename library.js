
let library = [
  { title: "Introduction to Javascript", author: "Oluwatise Kehinde", isAvailable: true },
  { title: "New School chemistry", author: "Albabio", isAvailable: true },
  { title: "The new school", author: "Jude Micheal", isAvailable: true },
  { title: "Introduction to Computer science", author: "Prof A.O. Ameen", isAvailable: true }
];

function listAvailableBooks() {
  console.log("Available Books:");
  for (let book of library) {
    if (book.isAvailable) {
      console.log(`- ${book.title} by ${book.author}`);
    }
  }
}

function borrowBook(title) {
  for (let book of library) {
    if (book.title === title) {
      if (book.isAvailable) {
        book.isAvailable = false;
        console.log(`You borrowed "${book.title}".`);
      } else {
        console.log(`"${book.title}" is already borrowed.`);
      }
      printSummary();
      return;
    }
  }
  console.log(`Book titled "${title}" not found.`);
  printSummary();
}


function returnBook(title) {
  for (let book of library) {
    if (book.title === title) {
      if (!book.isAvailable) {
        book.isAvailable = true;
        console.log(`You returned "${book.title}".`);
      } else {
        console.log(`"${book.title}" was not borrowed.`);
      }
      printSummary();
      return;
    }
  }
  console.log(`Book titled "${title}" not found.`);
  printSummary();
}

function printSummary() {
  console.log("Library Summary:");
  for (let book of library) {
    let status = book.isAvailable ? "Available" : "Borrowed";
    console.log(`- ${book.title} by ${book.author} | ${status}`);
  }
  console.log("/n");
}

listAvailableBooks();
borrowBook("The New School Chemistry");
borrowBook("Introduction to Javascript");
returnBook ("The New School Chemistry");
listAvailableBooks ();