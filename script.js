
// Sapaan untuk pengunjung website
alert("Selamat datang di Ch3e.o DIY!");
alert("Terima kasih sudah mengunjungi toko kami.");
alert("Yuk, temukan aksesoris favoritmu!");

// Nama usaha
const namaUMKM = "Ch3e.o DIY";
console.log("Nama UMKM:", namaUMKM);

// Jumlah produk awal
let jumlahProduk = 3;
console.log("Jumlah produk awal:", jumlahProduk);

// Menambahkan jumlah produk
jumlahProduk += 2;
console.log("Jumlah produk setelah ditambah:", jumlahProduk);

// Jumlah produk berdasarkan jenis
let gelang = 10;
let kalung = 8;
let keychain = 12;

console.log("Jumlah gelang:", gelang);
console.log("Jumlah kalung:", kalung);
console.log("Jumlah keychain:", keychain);

// Menghitung seluruh stok produk
let totalStok = gelang + kalung + keychain;
console.log("Total seluruh stok produk:", totalStok);

// ===== TUGAS 8 =====

// 1. Kategori Usia Pelanggan
function cekUsia() {
    let usia = document.getElementById("usia").value;
    let hasil = document.getElementById("hasilUsia");

    if (usia === "" || usia < 0) {
        hasil.textContent = "Masukkan usia dengan benar.";
    } else if (usia < 13) {
        hasil.textContent = "Kategori: Anak-anak";
    } else if (usia <= 17) {
        hasil.textContent = "Kategori: Remaja";
    } else if (usia <= 60) {
        hasil.textContent = "Kategori: Dewasa";
    } else {
        hasil.textContent = "Kategori: Lansia";
    }
}


// 2. Testimoni Pelanggan
let testimoni = [
    "Gelangnya lucu dan hasilnya rapi.",
    "Kalungnya bagus dan unik.",
    "Keychain-nya cocok untuk gantungan tas.",
    "Harganya terjangkau dan kualitasnya bagus.",
    "Senang belanja di Ch3e.o DIY."
];

testimoni.forEach(function(item, index) {
    let p = document.createElement("p");
    p.textContent = (index + 1) + ". " + item;

    document.getElementById("daftarTestimoni")
    .appendChild(p);
});



// 3. Menghitung Total Belanja
function hitungTotal(harga, jumlah) {
    return harga * jumlah;
}

document.getElementById("formBelanja")
.addEventListener("submit", function(event) {
    event.preventDefault();

    let hargaGelang = Number(document.getElementById("hargaGelang").value);
    let jumlahGelang = Number(document.getElementById("jumlahGelang").value);

    let hargaKalung = Number(document.getElementById("hargaKalung").value);
    let jumlahKalung = Number(document.getElementById("jumlahKalung").value);

    let hargaKeychain = Number(document.getElementById("hargaKeychain").value);
    let jumlahKeychain = Number(document.getElementById("jumlahKeychain").value);

    if (
        hargaGelang < 0 || jumlahGelang < 0 ||
        hargaKalung < 0 || jumlahKalung < 0 ||
        hargaKeychain < 0 || jumlahKeychain < 0
    ) {
        document.getElementById("hasilTotal").textContent =
        "Harga dan jumlah tidak boleh kurang dari 0.";
    } else {
        let totalGelang = hitungTotal(hargaGelang, jumlahGelang);
        let totalKalung = hitungTotal(hargaKalung, jumlahKalung);
        let totalKeychain = hitungTotal(hargaKeychain, jumlahKeychain);

        let total = totalGelang + totalKalung + totalKeychain;

        document.getElementById("hasilTotal").textContent =
        "Total Belanja: Rp " + total.toLocaleString("id-ID");
    }
});
