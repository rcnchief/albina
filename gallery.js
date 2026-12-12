(function () {
  var PHOTOS_DIR = "photos/";

  // СПИСОК ФОТО. Каждое новое фото = одна строка сюда + файл в папку photos/.
  // Порядок строк = порядок в галерее и в слайдшоу.
  var photos = [
    { file: "photo1.jpg", caption: "Альбина смеётся ветру — лёгкая, живая, с той самой улыбкой, за которую её так любили." },
    { file: "photo2.jpg", caption: "С мамой. Самая тёплая опора в жизни — и самая нежная любовь." },
    { file: "photo3.jpg", caption: "В светлом костюме — деловая, собранная, думающая. Та Альбина, что училась всю жизнь и не умела останавливаться." },
    { file: "photo4.jpg", caption: "Чёрно-белый кадр — молитва, усталость и тихая надежда. Здесь слышно, как она просила сил жить дальше." },
    { file: "photo5.jpg", caption: "В красном с веерами — артистичная, праздничная, умеющая превратить любой день в маленький спектакль." },
    { file: "photo6.jpg", caption: "С золотым нимбом — почти иконописный образ. Альбина Счастливая: та, что писала книги о свете даже в темноте." },
    { file: "photo7.jpg", caption: "Среди книг — читательница и писательница. Здесь её дом, её мир, её двадцать одна книга." }
  ];

  var galleryEl = document.getElementById("gallery");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCaption = document.getElementById("lbCaption");
  var toggleBtn = document.getElementById("slideshowToggle");
  var current = 0;
  var slideshowTimer = null;
  var SLIDESHOW_MS = 4000;

  function buildGallery() {
    if (!galleryEl) return;
    photos.forEach(function (p, i) {
      var a = document.createElement("a");
      a.href = "#";
      a.setAttribute("role", "button");
      a.setAttribute("tabindex", "0");
      var img = document.createElement("img");
      img.src = PHOTOS_DIR + p.file;
      img.alt = p.caption;
      img.loading = "lazy";
      a.appendChild(img);
      a.addEventListener("click", function (e) { e.preventDefault(); openLightbox(i); });
      a.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); }
      });
      galleryEl.appendChild(a);
    });
  }

  function openLightbox(i) {
    current = i;
    lightbox.hidden = false;
    showSlide(i);
    document.addEventListener("keydown", onKey);
  }
  function closeLightbox() {
    lightbox.hidden = true;
    stopSlideshow();
    document.removeEventListener("keydown", onKey);
  }
  function showSlide(i) {
    var p = photos[i];
    lbImg.src = PHOTOS_DIR + p.file;
    lbImg.alt = p.caption;
    lbCaption.textContent = p.caption;
  }
  function nextSlide() { current = (current + 1) % photos.length; showSlide(current); }
  function prevSlide() { current = (current - 1 + photos.length) % photos.length; showSlide(current); }

  function startSlideshow() {
    stopSlideshow();
    toggleBtn.setAttribute("aria-pressed", "true");
    toggleBtn.textContent = "⏸ Пауза";
    slideshowTimer = setInterval(nextSlide, SLIDESHOW_MS);
  }
  function stopSlideshow() {
    if (slideshowTimer !== null) clearInterval(slideshowTimer);
    slideshowTimer = null;
    toggleBtn.setAttribute("aria-pressed", "false");
    toggleBtn.textContent = "▶ Слайдшоу";
  }
  function toggleSlideshow() {
    if (slideshowTimer === null) startSlideshow(); else stopSlideshow();
  }

  function onKey(e) {
    if (e.key === "Escape") { closeLightbox(); }
    else if (e.key === "ArrowRight") { nextSlide(); }
    else if (e.key === "ArrowLeft") { prevSlide(); }
    else if (e.key === " ") { e.preventDefault(); toggleSlideshow(); }
  }

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbNext").addEventListener("click", function () { nextSlide(); });
  document.getElementById("lbPrev").addEventListener("click", function () { prevSlide(); });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  toggleBtn.addEventListener("click", toggleSlideshow);

  buildGallery();

  // ---- воспоминания близких ----
  (function () {
    var form = document.getElementById("memoryForm");
    var list = document.getElementById("memoriesList");

    function loadMemories() {
      var saved = localStorage.getItem("memories");
      if (!saved) return [];
      try { return JSON.parse(saved); } catch (e) { return []; }
    }

    function saveMemories(arr) {
      localStorage.setItem("memories", JSON.stringify(arr));
    }

    function render() {
      var memories = loadMemories();
      if (!memories.length) {
        list.innerHTML = '<p class="no-memories">Пока никто не оставил воспоминание. Будьте первым.</p>';
        return;
      }
      list.innerHTML = "";
      memories.forEach(function (m) {
        var item = document.createElement("div");
        item.className = "memory-item";
        var header = document.createElement("div");
        header.className = "memory-header";
        var nameEl = document.createElement("span");
        nameEl.className = "memory-name";
        nameEl.textContent = m.name;
        var relEl = document.createElement("span");
        relEl.className = "memory-relation";
        relEl.textContent = m.relation ? "(" + m.relation + ")" : "";
        var dateEl = document.createElement("span");
        dateEl.className = "memory-date";
        dateEl.textContent = m.date;
        header.appendChild(nameEl);
        header.appendChild(relEl);
        header.appendChild(dateEl);
        var textEl = document.createElement("p");
        textEl.className = "memory-text";
        textEl.textContent = m.message;
        item.appendChild(header);
        item.appendChild(textEl);
        list.appendChild(item);
      });
    }

    if (form && list) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = form.name.value.trim();
        var relation = form.relation.value.trim();
        var message = form.message.value.trim();
        if (!name || !message) return;
        var memories = loadMemories();
        memories.unshift({
          name: name,
          relation: relation,
          date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          message: message
        });
        saveMemories(memories);
        form.reset();
        render();
      });
      render();
    }
  })();
})();
