// kalkulator.js – Logika perhitungan nilai akhir semester
// 202432031 - SHAKILA FAZILA ADHAR

/**
 * Menghitung nilai akhir berdasarkan bobot Tugas 30%, UTS 30%, UAS 40%
 * @param {number} tugas  - Nilai tugas (0-100)
 * @param {number} uts    - Nilai UTS (0-100)
 * @param {number} uas    - Nilai UAS (0-100)
 * @returns {number} Nilai akhir
 */
function hitungNilaiAkhir(tugas, uts, uas) {
  return (tugas * 0.3) + (uts * 0.3) + (uas * 0.4);
}

/**
 * Menentukan grade berdasarkan nilai akhir
 * A >= 80, B >= 70, C >= 60, D >= 50, selainnya E
 * @param {number} nilai - Nilai akhir
 * @returns {string} Huruf grade
 */
function tentukanGrade(nilai) {
  if (nilai >= 80) return 'A';
  if (nilai >= 70) return 'B';
  if (nilai >= 60) return 'C';
  if (nilai >= 50) return 'D';
  return 'E';
}

/**
 * Memvalidasi satu input nilai
 * @param {string} nilai - String nilai dari input
 * @param {string} nama  - Nama field untuk pesan error
 * @returns {string|null} Pesan error, atau null jika valid
 */
function validasiInput(nilai, nama) {
  if (nilai === '' || nilai === null || nilai === undefined) {
    return `${nama} tidak boleh kosong.`;
  }
  const num = Number(nilai);
  if (isNaN(num)) {
    return `${nama} harus berupa angka.`;
  }
  if (num < 0 || num > 100) {
    return `${nama} harus berada di rentang 0–100.`;
  }
  return null;
}

// Window onload – Tampilkan pesan sambutan
window.onload = function () {
  const welcomeEl = document.getElementById('welcome-msg');
  if (welcomeEl) {
    welcomeEl.textContent = '👋 Halam siap. Masukkan nilai kamu untuk memulai perhitungan.';
  }

  // Event listener pada tombol Hitung
  const btnHitung = document.getElementById('btn-hitung');
  if (btnHitung) {
    btnHitung.addEventListener('click', handleHitung);
  }
};

// Handler tombol Hitung
function handleHitung() {
  const tugasRaw = document.getElementById('nilai-tugas').value.trim();
  const utsRaw   = document.getElementById('nilai-uts').value.trim();
  const uasRaw   = document.getElementById('nilai-uas').value.trim();

  // Debug log
  console.log('=== INPUT MENTAH ===');
  console.log('Tugas:', tugasRaw, '| UTS:', utsRaw, '| UAS:', uasRaw);

  const errorEl   = document.getElementById('error-msg');
  const hasilWrap = document.getElementById('hasil-wrap');

  // Sembunyikan hasil & error dulu
  hasilWrap.style.display = 'none';
  errorEl.style.display   = 'none';
  errorEl.textContent     = '';

  // Validasi
  const errTugas = validasiInput(tugasRaw, 'Nilai Tugas');
  const errUts   = validasiInput(utsRaw,   'Nilai UTS');
  const errUas   = validasiInput(uasRaw,   'Nilai UAS');

  const firstError = errTugas || errUts || errUas;
  if (firstError) {
    errorEl.textContent   = firstError;
    errorEl.style.display = 'block';
    return;
  }

  const tugas = Number(tugasRaw);
  const uts   = Number(utsRaw);
  const uas   = Number(uasRaw);

  const nilaiAkhir = hitungNilaiAkhir(tugas, uts, uas);
  const grade      = tentukanGrade(nilaiAkhir);

  // Debug log hasil
  console.log('=== HASIL ===');
  console.log('Nilai Akhir:', nilaiAkhir.toFixed(2), '| Grade:', grade);

  // Tampilkan hasil
  document.getElementById('hasil-nilai').textContent = nilaiAkhir.toFixed(2);

  const gradeEl = document.getElementById('hasil-grade');
  gradeEl.textContent = grade;
  // Hapus class grade sebelumnya
  gradeEl.className = 'hasil-grade grade-' + grade;

  hasilWrap.style.display = 'block';
}