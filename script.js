// QRCode kütüphanesi CDN yerine lokal dosyadan yüklenir (qrcodejs - davidshimjs)
// Global olarak 'QRCode' constructor'ını kullanıma sunar

// DOM elementlerine referanslar
const urlInput = document.getElementById('url-input');
const generateBtn = document.getElementById('generate-btn');
const errorMsg = document.getElementById('error-msg');
const canvasWrapper = document.getElementById('canvas-wrapper');
const canvasInnerWrapper = document.getElementById('canvas-inner-wrapper');
const urlLabel = document.getElementById('url-label');
const downloadHint = document.getElementById('download-hint');
const navCreateBtn = document.getElementById('nav-create-btn');

// Mevcut QRCode örneğini tutar, böylece temizleyip yeniden oluşturabiliriz
let qrInstance = null;

/**
 * Girişin boş veya sadece boşluk karakterlerinden oluşmadığını doğrular.
 * Geçerliyse kırpılmış URL string'ini, geçersizse null döndürür.
 */
function getValidatedUrl() {
  const value = urlInput.value.trim();
  if (!value) {
    return null;
  }
  return value;
}

/**
 * Kullanıcıya hata mesajı gösterir.
 */
function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.add('visible');
}

/**
 * Hata mesajını gizler.
 */
function hideError() {
  errorMsg.classList.remove('visible');
}

/**
 * Verilen URL'den QR kod oluşturur ve
 * görüntüleme alanında gösterir.
 */
function generateQR(url) {
  // Önceki QR kodu varsa temizle
  if (qrInstance) {
    qrInstance.clear();
    canvasInnerWrapper.innerHTML = '';
  } else {
    // İlk defa oluşturuluyorsa (placeholder'ı sil)
    canvasInnerWrapper.innerHTML = '';
  }

  // Wrapper div içinde yeni bir QRCode örneği oluştur
  qrInstance = new QRCode(canvasInnerWrapper, {
    text: url,
    width: 320,
    height: 320,
    colorDark: '#000000',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });

  // QR kod alanını animasyonla göster
  canvasWrapper.classList.remove('show');
  // Animasyonun yeniden oynatılması için reflow tetikle
  void canvasWrapper.offsetWidth;
  canvasWrapper.classList.add('show');

  // QR kodun altında URL etiketini göster
  urlLabel.textContent = url;
  urlLabel.classList.add('show');

  // İndirme ipucunu göster
  downloadHint.classList.add('show');
}

// Butona tıklandığında QR kod oluştur
generateBtn.addEventListener('click', function () {
  hideError();

  var url = getValidatedUrl();

  if (!url) {
    showError('Please enter a URL or text.');
    return;
  }

  generateQR(url);
});

// Enter tuşuna basıldığında da QR kod oluştur
urlInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    generateBtn.click();
  }
});

/**
 * QR kod resmine tıklandığında PNG olarak indirir.
 * Canvas'tan veriyi alıp geçici bir indirme bağlantısı oluşturur.
 */
canvasWrapper.addEventListener('click', function () {
  // Canvas elementini bul
  var canvas = canvasWrapper.querySelector('canvas');
  if (!canvas) return;

  // Canvas'tan PNG formatında veri URL'si oluştur
  var dataUrl = canvas.toDataURL('image/png');

  // Geçici bir <a> elementi oluştur ve indirmeyi tetikle
  var link = document.createElement('a');
  link.href = dataUrl;
  link.download = 'qr-code.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// Üst menüdeki Oluştur butonuna tıklandığında input alanına odaklan
if (navCreateBtn) {
  navCreateBtn.addEventListener('click', function () {
    urlInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Göz çekmesi için input alanına flash efekti veriyoruz
    const inputWrapper = urlInput.parentElement;
    inputWrapper.classList.remove('highlight-pulse');
    void inputWrapper.offsetWidth; // Reflow tetikle ki animasyon baştan oynasın
    inputWrapper.classList.add('highlight-pulse');

    // Scroll animasyonu ile cakismamasi için kucuk bir gecikme ile focusluyoruz
    setTimeout(() => {
      urlInput.focus();
    }, 100);
  });
}

// Sayfa kaydırma animasyonları (Scroll Reveal)
document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Elemanın %15'i göründüğünde
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Sadece bir kere animasyon göstersin
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
});
