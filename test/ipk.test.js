// Test memakai test runner bawaan Node.js (node:test), tanpa paket tambahan.
const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
const { hitungIpk, batasSks } = require('../src/ipk');

describe('hitungIpk', () => {
  test('belum ada nilai menghasilkan IPK 0', () => {
    assert.equal(hitungIpk([]), 0);
  });

  test('satu mata kuliah 1 SKS bernilai A menghasilkan IPK 4', () => {
    assert.equal(hitungIpk([{ kode: 'X1', sks: 1, huruf: 'A' }]), 4);
  });

  test('IPK memperhitungkan bobot SKS', () => {
    // (4 x 3 + 2 x 2) / 5 = 3,2
    const nilai = [
      { kode: 'TI702', sks: 3, huruf: 'A' },
      { kode: 'TI701', sks: 2, huruf: 'C' },
    ];
    assert.equal(hitungIpk(nilai), 3.2);
  });

  test('IPK satu semester mahasiswa', () => {
    // (3x4 + 3x3 + 3x3 + 2x4 + 6x2) / 17 = 50 / 17 = 2,94
    const nilai = [
      { kode: 'TI703', sks: 3, huruf: 'A' },
      { kode: 'TI704', sks: 3, huruf: 'B' },
      { kode: 'TI705', sks: 3, huruf: 'B' },
      { kode: 'TI701', sks: 2, huruf: 'A' },
      { kode: 'TI708', sks: 6, huruf: 'C' },
    ];
    assert.equal(hitungIpk(nilai), 2.94);
  });
});

describe('batasSks (boundary value analysis)', () => {
  test('IPK 3,00 tepat di batas: 24 SKS', () => assert.equal(batasSks(3.0), 24));
  test('IPK 2,99 di bawah batas: 21 SKS', () => assert.equal(batasSks(2.99), 21));
  test('IPK 2,50 tepat di batas: 21 SKS', () => assert.equal(batasSks(2.5), 21));
  test('IPK 2,49 di bawah batas: 18 SKS', () => assert.equal(batasSks(2.49), 18));
  test('IPK 2,00 tepat di batas: 18 SKS', () => assert.equal(batasSks(2.0), 18));
  test('IPK 1,99 di bawah batas: 15 SKS', () => assert.equal(batasSks(1.99), 15));
});
