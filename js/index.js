const title = document.querySelector('.opening-title')

// Create container for better responsive layout
title.style.display = 'flex'
title.style.flexWrap = 'wrap'
title.style.justifyContent = 'center'
title.style.gap = '0.5rem'

function animateText(textStr) {
  title.innerHTML = '';
  const textChars = textStr.split('');
  let delayIdx = 0;
  for (let index = 0; index < textChars.length; index++) {
    if (textChars[index] === '|') {
      title.innerHTML += `<div style="flex-basis: 100%; height: 0;"></div>`;
    } else if (textChars[index] !== ' ') {
      title.innerHTML += `<span>${textChars[index]}</span>`;
      delayIdx++;
    } else {
      title.innerHTML += `<span style='width: 1rem'></span>`;
      delayIdx++;
    }
  }

  const textElements = document.querySelectorAll('.opening-title span');
  textElements.forEach((element, idx) => {
    // Animasi mengetik berurutan tiap 0.1 detik
    element.style.animationDelay = `${idx * 0.1}s`;
  });
}

// Tampilkan teks awal sesuai request
animateText('Aku punya|sesuatu buat|kamu');

const openBtn = document.querySelector('.btn');
if (openBtn) {
  openBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Mencegah pindah halaman langsung
    
    // Sembunyikan container tombol
    openBtn.parentElement.style.display = 'none';
    
    // Ganti animasi teks ke yang baru dan tempatkan kata Cantik di bawah
    animateText('Sebentar ya|Cantik');
    
    // Memberikan waktu yang cukup agar animasi mengetik selesai (selesai sekitar 2.6 detik) 
    // Jadi kita atur jeda menjadi 4.5 detik sebelum layar berganti
    setTimeout(() => {
      document.getElementById('opening-container').style.display = 'none';
      
      const flowerContainer = document.getElementById('flower-container');
      flowerContainer.style.display = 'flex';
      
      // Jalankan animasi bunga & teks I love you
      if (typeof window.startFlowers === 'function') {
        window.startFlowers();
      }
    }, 4500); // 4.5 detik jeda total
  });
}

