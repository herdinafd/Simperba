function searchBook() {
  let input = document.querySelector("input").value.toLowerCase();
  let books = document.querySelectorAll(".book-card");

  books.forEach(book => {
    let title = book.innerText.toLowerCase();
    book.style.display = title.includes(input) ? "block" : "none";
  });
}