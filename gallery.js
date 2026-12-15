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
    { file: "photo7.jpg", caption: "Среди книг — читательница и писательница. Здесь её дом, её мир, её двадцать одна книга." },
    { file: "photo8.jpg", caption: "Эксперимент с цветом волос." },
    { file: "photo9.jpg", caption: "" },
    { file: "photo10.jpg", caption: "" },
    { file: "photo11.jpg", caption: "" },
    { file: "photo12.jpg", caption: "" },
    { file: "photo13.jpg", caption: "" },
    { file: "photo14.jpg", caption: "" },
    { file: "photo15.jpg", caption: "" },
    { file: "photo16.jpg", caption: "" },
    { file: "photo17.jpg", caption: "" },
    { file: "photo18.jpg", caption: "" },
    { file: "photo19.jpg", caption: "" },
    { file: "photo20.jpg", caption: "" },
    { file: "photo21.jpg", caption: "" },
    { file: "photo22.jpg", caption: "" },
    { file: "photo23.jpg", caption: "" },
    { file: "photo24.jpg", caption: "" },
    { file: "photo25.jpg", caption: "" },
    { file: "photo26.jpg", caption: "" },
    { file: "photo27.jpg", caption: "" },
    { file: "photo28.jpg", caption: "" },
    { file: "photo29.jpg", caption: "" },
    { file: "photo30.jpg", caption: "" },
    { file: "photo31.jpg", caption: "" },
    { file: "photo32.jpg", caption: "" },
    { file: "photo33.jpg", caption: "" },
    { file: "photo34.jpg", caption: "" },
    { file: "photo35.jpg", caption: "" },
    { file: "photo36.jpg", caption: "" },
    { file: "photo37.jpg", caption: "" },
    { file: "photo38.jpg", caption: "" },
    { file: "photo39.jpg", caption: "" },
    { file: "photo40.jpg", caption: "" },
    { file: "photo41.jpg", caption: "" },
    { file: "photo42.jpg", caption: "" },
    { file: "photo43.jpg", caption: "" },
    { file: "photo44.jpg", caption: "" },
    { file: "photo45.jpg", caption: "" },
    { file: "photo46.jpg", caption: "" },
    { file: "photo47.jpg", caption: "" },
    { file: "photo48.jpg", caption: "" },
    { file: "photo49.jpg", caption: "" },
    { file: "photo50.jpg", caption: "" },
    { file: "photo51.jpg", caption: "" },
    { file: "photo52.jpg", caption: "" },
    { file: "photo53.jpg", caption: "" },
    { file: "photo54.jpg", caption: "" },
    { file: "photo55.jpg", caption: "" },
    { file: "photo56.jpg", caption: "" },
    { file: "photo57.jpg", caption: "" },
    { file: "photo58.jpg", caption: "" },
    { file: "photo59.jpg", caption: "" },
    { file: "photo60.jpg", caption: "" },
    { file: "photo61.jpg", caption: "" },
    { file: "photo62.jpg", caption: "" },
    { file: "photo63.jpg", caption: "" },
    { file: "photo64.jpg", caption: "" }

  ];

  var galleryEl = document.getElementById("gallery");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCaption = document.getElementById("lbCaption");
  var toggleBtn = document.getElementById("slideshowToggle");
  var current = 0;
  var slideshowTimer = null;
  var SLIDESHOW_MS = 5000;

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
})();
