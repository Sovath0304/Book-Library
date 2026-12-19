// Data stored in an array of objects
let books = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
  },
  { id: 2, title: "Sapiens", author: "Yuval Noah Harari", category: "History" },
];

let editIndex = -1; // -1 means we are adding, not editing

const form = document.getElementById("bookForm");
const bookId = document.getElementById("bookId");
const title = document.getElementById("title");
const author = document.getElementById("author");
const category = document.getElementById("category");
const saveButton = document.getElementById("saveButton");
const tableBody = document.getElementById("tableBody");

// Load data from the array into the table
function loadTable() {
  tableBody.innerHTML = "";
  books.forEach(function (book, index) {
    const row = tableBody.insertRow();
    [book.id, book.title, book.author, book.category].forEach(function (value) {
      row.insertCell().textContent = value;
    });
    const actions = row.insertCell();
    actions.innerHTML =
      '<button onclick="editBook(' +
      index +
      ')">Edit</button> ' +
      '<button class="delete" onclick="deleteBook(' +
      index +
      ')">Delete</button>';
  });
}

// Add and Update
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const book = {
    id: Number(bookId.value),
    title: title.value.trim(),
    author: author.value.trim(),
    category: category.value,
  };

  const duplicate = books.some(function (b, i) {
    return b.id === book.id && i !== editIndex;
  });
  if (duplicate) {
    alert("This Book ID already exists. Please use another ID.");
    return;
  }

  if (editIndex === -1) {
    books.push(book); // add
  } else {
    books[editIndex] = book; // update
  }

  resetForm();
  loadTable();
});

// Edit: put the row's data back into the form
function editBook(index) {
  const book = books[index];
  bookId.value = book.id;
  title.value = book.title;
  author.value = book.author;
  category.value = book.category;
  editIndex = index;
  saveButton.textContent = "Update Book";
  title.focus();
}

// Delete
function deleteBook(index) {
  if (!confirm("Delete " + books[index].title + "?")) return;
  books.splice(index, 1);
  resetForm(); // indexes change after delete, so leave edit mode
  loadTable();
}

function resetForm() {
  form.reset();
  editIndex = -1;
  saveButton.textContent = "Add Book";
}

loadTable();
