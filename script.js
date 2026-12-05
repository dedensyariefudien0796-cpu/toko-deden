let jumlahBarang = 0;
let totalHarga = 0;

function beli(namaProduk, harga) {
  jumlahBarang = jumlahBarang + 1;
  totalHarga = totalHarga + harga;

  document.getElementById("jumlah").textContent = jumlahBarang;
  document.getElementById("total").textContent = totalHarga.toLocaleString("id-ID");
}
function kosongkan() {
  jumlahBarang = 0;
  totalHarga = 0;

  document.getElementById("jumlah").textContent = jumlahBarang;
  document.getElementById("total").textContent = totalHarga;
}
