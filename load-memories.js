(function () {
  var container = document.getElementById('memoriesList');
  if (!container) return;

  fetch('memories.json')
    .then(function (res) { return res.json(); })
    .then(function (memories) {
      if (!Array.isArray(memories) || !memories.length) {
        container.innerHTML = '<p class="no-memories">Пока никто не оставил воспоминание. Будьте первым.</p>';
        return;
      }
      container.innerHTML = '';
      memories.forEach(function (m) {
        var item = document.createElement('div');
        item.className = 'memory-item';

        var header = document.createElement('div');
        header.className = 'memory-header';

        var nameEl = document.createElement('span');
        nameEl.className = 'memory-name';
        nameEl.textContent = m.name;

        var relEl = document.createElement('span');
        relEl.className = 'memory-relation';
        relEl.textContent = m.relation ? ' (' + m.relation + ')' : '';

        var dateEl = document.createElement('span');
        dateEl.className = 'memory-date';
        dateEl.textContent = m.date;

        header.appendChild(nameEl);
        header.appendChild(relEl);
        header.appendChild(dateEl);

        var textEl = document.createElement('p');
        textEl.className = 'memory-text';
        textEl.textContent = m.message;

        item.appendChild(header);
        item.appendChild(textEl);
        container.appendChild(item);
      });
    })
    .catch(function () {
      container.innerHTML = '<p class="no-memories">Не удалось загрузить воспоминания. Попробуйте обновить страницу.</p>';
    });
})();
