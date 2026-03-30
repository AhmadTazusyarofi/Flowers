
window.startFlowers = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const textStr = 'I Love You|Dela Risma';
    const titles = textStr.split('');
    const titleElement = document.getElementById('title');
    
    // Hapus konten awal jika ada
    titleElement.innerHTML = '';
    
    // Buat dua baris secara terpisah agar mudah di-styling (ukuran I Love You lebih besar)
    const line1 = document.createElement('div');
    line1.style.fontSize = '1.6em'; // Memperbesar ukuran teks baris 1
    line1.style.fontWeight = 'bold';
    line1.style.marginBottom = '15px'; // Jarak antar baris
    
    const line2 = document.createElement('div');
    line2.style.fontSize = '1.3em'; // Memperbesar ukuran teks baris ke 2 (dari 0.7em)
    
    titleElement.appendChild(line1);
    titleElement.appendChild(line2);

    // Memutar musik dari detik 58 dan otomatis berhenti pada 01:30 (90 detik)
    const bgm = document.getElementById('bgm');
    if (bgm) {
      bgm.currentTime = 58;
      const playPromise = bgm.play();
      if (playPromise !== undefined) {
          playPromise.catch(error => console.log('Autoplay prevented', error));
      }
      bgm.addEventListener('timeupdate', () => {
        if (bgm.currentTime >= 90) {
          bgm.pause();
        }
      });
    }

    let index = 0;
    let isSecondLine = false;

    function appendTitle() {
      if (index < titles.length) {
        if (titles[index] === '|') {
          isSecondLine = true;
        } else {
          if (isSecondLine) {
            line2.innerHTML += titles[index];
          } else {
            line1.innerHTML += titles[index];
          }
        }
        index++;
        setTimeout(appendTitle, 300);
      } else {
        // Setelah animasi pertama selesai, tunggu 3 detik untuk animasi kedua
        setTimeout(() => {
          // Hapus teks lama
          line1.innerHTML = '';
          line2.innerHTML = '';
          
          // Ubah styling baris pertama agar ukurannya menyamai teks Dela Risma (1.3em)
          line1.style.fontSize = '1.3em';
          line1.style.fontWeight = 'normal'; // sesuaikan dengan gaya biasa
          
          const newTextStr = 'Bunga aslinya|nanti yaa hehe';
          const newTitles = newTextStr.split('');
          let newIndex = 0;
          let newIsSecondLine = false;

          function appendNewTitle() {
            if (newIndex < newTitles.length) {
              if (newTitles[newIndex] === '|') {
                newIsSecondLine = true;
              } else {
                if (newIsSecondLine) {
                  line2.innerHTML += newTitles[newIndex];
                } else {
                  line1.innerHTML += newTitles[newIndex];
                }
              }
              newIndex++;
              setTimeout(appendNewTitle, 300);
            }
          }
          appendNewTitle();
        }, 2000); // Jeda 2 detik
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};