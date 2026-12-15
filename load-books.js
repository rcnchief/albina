(function () {
  var container = document.getElementById('booksList');
  if (!container) return;

  fetch('books.json')
    .then(function (res) { return res.json(); })
    .then(function (books) {
      if (!Array.isArray(books) || !books.length) {
        container.innerHTML = '<p class="no-books">Список книг пока пуст.</p>';
        return;
      }
      container.innerHTML = '';
      books.forEach(function (book, index) {
        var item = document.createElement('div');
        item.className = 'book-item';
        item.textContent = (index + 1) + '. ' + book.title;
        container.appendChild(item);
      });
    })
    .catch(function () {
      container.innerHTML = '<p class="no-books">Не удалось загрузить список книг.</p>';
    });
})();
