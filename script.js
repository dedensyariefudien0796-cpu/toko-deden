let jumlahBarang = 0;
let totalHarga = 0;
let daftarBarang = [];

function beli(namaProduk, harga) {
  jumlahBarang = jumlahBarang + 1;
  totalHarga = totalHarga + harga;
  daftarBarang.push(namaProduk);

  document.getElementById("jumlah").textContent = jumlahBarang;
  document.getElementById("total").textContent = totalHarga.toLocaleString("id-ID");
}

function kosongkan() {
  jumlahBarang = 0;
  totalHarga = 0;
  daftarBarang = [];

  document.getElementById("jumlah").textContent = jumlahBarang;
  document.getElementById("total").textContent = totalHarga;
}

function pesanWA() {
  if (jumlahBarang === 0) {
    alert("Keranjang masih kosong. Pilih barang dulu ya.");
    return;
  }

  let nomor = "62895629440232";
  let pesan = "Halo, saya mau pesan: " + daftarBarang.join(", ") + ". Total: Rp " + totalHarga.toLocaleString("id-ID");

  window.open("https://wa.me/" + nomor + "?text=" + encodeURIComponent(pesan), "_blank");
}let jumlahBarang = 0;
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
