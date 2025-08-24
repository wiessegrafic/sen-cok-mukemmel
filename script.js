const hayir = document.getElementById("hayir");
const evet = document.getElementById("evet");
const sonuc = document.getElementById("sonuc");
const body = document.body;

// Rastgele pozisyon fonksiyonu
function kacir() {
  const bodyWidth = window.innerWidth - hayir.offsetWidth;
  const bodyHeight = window.innerHeight - hayir.offsetHeight;

  const randomX = Math.floor(Math.random() * bodyWidth);
  const randomY = Math.floor(Math.random() * bodyHeight);

  hayir.style.left = randomX + "px";
  hayir.style.top = randomY + "px";

  // Kalp efekti (mavi veya mor)
  const renk = Math.random() < 0.5 ? "blue" : "purple";
  createHeart(randomX + hayir.offsetWidth/2, randomY + hayir.offsetHeight/2, renk);
}

// Kalp oluşturma
function createHeart(x, y, renk) {
  const heart = document.createElement("div");
  heart.className = `heart ${renk}`;
  heart.style.left = x + "px";
  heart.style.top = y + "px";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1500);
}

// Fareye gelince veya tıklamaya çalışınca kaç
hayir.addEventListener("mouseover", kacir);
hayir.addEventListener("click", (e) => {
  e.preventDefault();
  kacir();
});

// Evet butonuna tıklayınca
evet.addEventListener("click", () => {
  // Ana içerik kaybolsun
  document.getElementById("container").style.display = "none";
  document.querySelector("h1").style.display = "none";

  // Arka plan koyulaşsın
  body.style.background = "#111";

  // Yazıyı göster ve animasyonu uygula
  sonuc.style.display = "block";
  sonuc.style.animation = "showText 1s ease forwards";

  // Sayfa boyunca hafif mavi-mor kalpler uçuşsun
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    const renk = Math.random() < 0.5 ? "blue" : "purple";
    createHeart(x, y, renk);
  }
});

// Sayfa yüklendiğinde Hayır butonunu rastgele başlat
window.onload = kacir;
