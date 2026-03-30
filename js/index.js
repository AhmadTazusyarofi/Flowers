const title = document.querySelector('.title')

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

  const textElements = document.querySelectorAll('.title span');
  textElements.forEach((element, idx) => {
    // Animasi mengetik berurutan tiap 0.1 detik
    element.style.animationDelay = `${idx * 0.1}s`;
  });
}

// Tampilkan teks awal
animateText('Aku punya|sesuatu buat|kamu');

const openBtn = document.querySelector('.btn');
if (openBtn) {
  openBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Mencegah pindah halaman langsung
    
    // Sembunyikan container tombol
    openBtn.parentElement.style.display = 'none';
    
    // Ganti animasi teks ke yang baru
    animateText('Sebentar|yaa Cantik');
    
    // Setelah beberapa detik, baru pindah halaman
    setTimeout(() => {
      window.location.href = openBtn.getAttribute('href');
    }, 4500); // Tunggu sekitar 4.5 detik untuk membiarkan teks dianimasikan
  });
}

