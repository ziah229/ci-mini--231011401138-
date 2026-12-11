// Fungsi akademik sederhana untuk latihan continuous testing (pertemuan 14).
const BOBOT = { A: 4, B: 3, C: 2, D: 1, E: 0 };

// nilai: [{ kode, sks, huruf }]  ->  IPK dibulatkan 2 angka di belakang koma
function hitungIpk(nilai) {
  if (nilai.length === 0) return 0;
  let totalMutu = 0;
  let totalSks = 0;
  for (const n of nilai) {
    totalMutu += BOBOT[n.huruf] * n.sks;
    totalSks += n.sks;
  }
  const ipk = totalMutu / totalSks;
  return Math.round(ipk * 100) / 100;
}

// Batas SKS semester berikutnya berdasarkan IPK (aturan contoh untuk latihan)
function batasSks(ipk) {
  if (ipk >= 3.0) return 24;
  if (ipk >= 2.5) return 21;
  if (ipk >= 2.0) return 18;
  return 15;
}

module.exports = { hitungIpk, batasSks };
