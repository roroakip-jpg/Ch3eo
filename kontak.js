
// TUGAS 9 - FORM KONTAK CH3E.O DIY

document.addEventListener("DOMContentLoaded", function() {

    // Mengambil elemen dari HTML
    const form = document.getElementById("formKontak");
    const nama = document.getElementById("nama");
    const email = document.getElementById("email");
    const nomorHP = document.getElementById("nomorHP");
    const pesan = document.getElementById("pesan");

    const errorMsg = document.getElementById("errorMsg");
    const successMsg = document.getElementById("successMsg");
    const clearData = document.getElementById("clearData");


    // 1. Validasi nomor HP hanya angka
    nomorHP.addEventListener("input", function() {
        this.value = this.value.replace(/[^0-9]/g, "");
    });


    // 2. Mengirim formulir
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        errorMsg.textContent = "";
        successMsg.textContent = "";

        if (
            nama.value.trim() === "" ||
            email.value.trim() === "" ||
            nomorHP.value.trim() === "" ||
            pesan.value.trim() === ""
        ) {
            errorMsg.textContent =
            "Semua kolom harus diisi.";

        } else if (!/^[0-9]+$/.test(nomorHP.value)) {
            errorMsg.textContent =
            "Nomor HP hanya boleh berisi angka.";

        } else {
            successMsg.textContent =
            "Pesan berhasil dikirim! Terima kasih telah menghubungi Ch3e.o DIY.";

            form.reset();
        }
    });


    // 3. Tombol Clear Data
    clearData.addEventListener("click", function() {

        form.reset();

        errorMsg.textContent = "";
        successMsg.textContent = "";

    });

});

