/* =====================================================================
   Pertemuan 16 — script.js
   Materi yang dipraktikkan:
     A. let / const
     B. Arrow function
     C. Template literal
     D. Array method: map, filter, find
     E. DOM & event: click, input, submit
   Buka DevTools (F12) -> tab Console untuk melihat console.log().
   ===================================================================== */

//  - let: Can be reassigned (given a completely new value).
// - const: Cannot be reassigned, but the contents of arrays and objects can still be modified.
// ---------------------------------------------------------------------
// A. DATA — const untuk nilai yang tidak di-"isi ulang"
// ---------------------------------------------------------------------
// Di Python Anda menulis list of dict. Di JavaScript: array of object.
const keahlian = [
  { nama: "Python", tingkat: "mahir" },
  { nama: "Flask", tingkat: "mahir" },
  { nama: "SQLAlchemy", tingkat: "menengah" },
  { nama: "DeepSeek API", tingkat: "menengah" },
  { nama: "RAG", tingkat: "dasar" },
  { nama: "HTML & CSS", tingkat: "dasar" },
  { nama: "JavaScript", tingkat: "dasar" },
];

// Ini adalah function untuk menampilkan keahlian 
const tampilanKeahlian = () => {
  const daftarHtml = keahlian.map((k) => `<li>${k.nama} <span class ="tingkat">${k.tingkat} wow</span></li>`);
  elKeahlian.innerHTML = daftarHtml.join('');
}

const proyek = [
  {
    id: 1,
    judul: "Kalkulator & Konverter Satuan",
    kategori: "python",
    ringkas: "Program CLI pertama saya.",
    detail: "Dibuat di Pertemuan 1. Berlatih variabel, operator, input/output, dan f-string.",
  },
  {
    id: 2,
    judul: "API Catatan (Notes)",
    kategori: "backend",
    ringkas: "REST API CRUD dengan Flask dan database.",
    detail: "Pertemuan 5–6. CRUD lengkap, tersambung ke SQLite lewat SQLAlchemy, diuji dengan Postman.",
  },
  {
    id: 3,
    judul: "Task Manager API",
    kategori: "backend",
    ringkas: "Mini project backend dengan login JWT.",
    detail: "Pertemuan 10. Register, login, relasi User → Task, validasi input, dan test dengan pytest.",
  },
  {
    id: 4,
    judul: "Chatbot Tanya-Jawab Dokumen",
    kategori: "ai",
    ringkas: "Prototype RAG dengan ChromaDB.",
    detail: "Pertemuan 14. Dokumen dipotong menjadi chunk, disimpan sebagai embedding, lalu dipakai sebagai konteks jawaban.",
  },
  {
    id: 5,
    judul: "Santai AI Assistant",
    kategori: "ai",
    ringkas: "AI service API: auth + chat + RAG.",
    detail: "Pertemuan 15. Riwayat chat tersimpan di database, ada rate limiting dan batas token harian.",
  },
  {
    id: 6,
    judul: "Android apps",
    kategori: "Flutter",
    ringkas: "app pakai flutter",
    detail: "Proyek ahir belajar flutter",
  },
];

// let untuk nilai yang BERUBAH selama halaman dipakai ("state" sederhana)
let kategoriAktif = "semua";
let kataKunci = "";

// ---------------------------------------------------------------------
// E1. DOM — mengambil elemen HTML agar bisa diubah lewat JavaScript
// ---------------------------------------------------------------------
const elKeahlian = document.querySelector("#daftar-keahlian");
const elTombolKategori = document.querySelector("#tombol-kategori");
const elDaftarProyek = document.querySelector("#daftar-proyek");
const elInfoHasil = document.querySelector("#info-hasil");
const elInputCari = document.querySelector("#input-cari");
const elPanelDetail = document.querySelector("#panel-detail");
const elTombolTema = document.querySelector("#tombol-tema");
const elForm = document.querySelector("#form-kontak");
const elStatusForm = document.querySelector("#status-form");

// ---------------------------------------------------------------------
// B. ARROW FUNCTION — cara singkat menulis function
// ---------------------------------------------------------------------
// function biasa  : function hurufBesarAwal(teks) { return ... }
// arrow function  : const hurufBesarAwal = (teks) => ...
const hurufBesarAwal = (teks) => teks.charAt(0).toUpperCase() + teks.slice(1);

const sapaanSesuaiJam = (jam) => {
  if (jam < 11) return "Selamat pagi!";
  if (jam < 15) return "Selamat siang!";
  if (jam < 19) return "Selamat sore!";
  return "Selamat malam!";
};

// ---------------------------------------------------------------------
// D1. MAP — mengubah SETIAP item array menjadi bentuk lain
//     (mirip list comprehension di Python)
// ---------------------------------------------------------------------
const tampilkanKeahlian = () => {
  // C. TEMPLATE LITERAL: pakai backtick ` ` dan ${...} — mirip f-string Python
  const daftarHtml = keahlian.map(
    (k) => `<li>${k.nama} <span class="tingkat">· ${k.tingkat}</span></li>`
  );
  elKeahlian.innerHTML = daftarHtml.join("");
};

const tampilkanTombolKategori = () => {
  // Ambil kategori unik dari data: map -> Set (membuang duplikat) -> array lagi
  const daftarKategori = ["semua", ...new Set(proyek.map((p) => p.kategori))];

  elTombolKategori.innerHTML = daftarKategori
    .map((kat) => {
      const classAktif = kat === kategoriAktif ? "aktif" : "";
      return `<button type="button" class="tombol tombol-garis ${classAktif}" data-kategori="${kat}">
                ${hurufBesarAwal(kat)}
              </button>`;
    })
    .join("");
};

// ---------------------------------------------------------------------
// D2. FILTER — mengambil HANYA item yang lolos syarat
// ---------------------------------------------------------------------
// FUNCTION 1: Filter projects based on category and search keyword
const saringProyek = () =>

  // STEP 1: Filter projects by category
  // If kategoriAktif is "semua", show all projects.
  // Otherwise, only show projects matching the selected category.

  // STEP 2: Filter projects based on the search keyword
  // Convert the project title and keyword to lowercase
  // so the search is not case-sensitive.
  // includes() checks whether the title contains the keyword.
  proyek.filter((p) => kategoriAktif === "semua" || p.kategori === kategoriAktif).filter((p) => p.judul.toLowerCase().includes(kataKunci.toLowerCase()));


// FUNCTION 2: Display the filtered projects on the webpage
const tampilkanProyek = () => {

  // STEP 1: Call saringProyek() to get projects
  const hasil = saringProyek();

  // STEP 2: Display how many projects match the filter.
  // hasil.length = number of matching projects.
  // proyek.length = total number of projects.
  elInfoHasil.textContent = `Menampilkan ${hasil.length} dari ${proyek.length} proyek`;

  // STEP 3: Check whether any matching projects exist.
  // If no projects match, display a message and stop the function.
  if (hasil.length === 0) {
    elDaftarProyek.innerHTML = `<p>Tidak ada proyek yang cocok.</p>`;
    return;
  }

  // STEP 4:To filter the projects that is shown on 'hasil'
  // map() loops through each project and creates an HTML article.
  elDaftarProyek.innerHTML = hasil
    .map(
      (p) => `
      <article class="kartu-proyek">
        <span class="label">${p.kategori}</span>
        <h3>${p.judul}</h3>
        <p>${p.ringkas}</p>
        <button type="button" class="tombol tombol-garis" data-id="${p.id}">Lihat detail</button>
      </article>`
    )

    // STEP 5: Combine all generated HTML cards into one string.
    .join("");
};

// ---------------------------------------------------------------------
// D3. FIND — mengambil SATU item pertama yang cocok (atau undefined)
// ---------------------------------------------------------------------

// FUNCTION: Display the details of a selected project
const tampilkanDetail = (id) => {

  // STEP 1: Find a project based on its ID.
  // find() searches through the proyek array one by one.
  // (p) represents each project being checked.
  // p.id === id checks whether the project's ID matches the given ID.
  // If a match is found, return that project.
  // If no match is found, return undefined.
  const dipilih = proyek.find((p) => p.id === id);

  // STEP 2: Check whether the project exists.
  // If dipilih is undefined (no matching project),
  // stop the function using return.
  if (!dipilih) return;

  // STEP 3: Display the selected project's title on the webpage.
  // querySelector() finds an HTML element using its CSS selector.
  // textContent inserts the project's title as text.
  document.querySelector("#detail-judul").textContent = dipilih.judul;

  // STEP 4: Display the selected project's detailed description.
  document.querySelector("#detail-isi").textContent = dipilih.detail;

  // STEP 5: Make the detail panel visible.
  // hidden = false means the HTML element is no longer hidden.
  elPanelDetail.hidden = false;

  // STEP 6: Print the selected project information in the console.
  // Useful for checking and debugging the selected project.
  console.log("Detail proyek dibuka:", dipilih);
};

// ---------------------------------------------------------------------
// E2. EVENT — "Saat X terjadi, jalankan function Y"
// ---------------------------------------------------------------------

// (1) CLICK — Tombol kategori
// Event listener dipasang pada parent element (event delegation).
// Jadi, kita tidak perlu memasang listener pada setiap tombol.

elTombolKategori.addEventListener("click", (event) => {

  // STEP 1: Find the button that was clicked.
  // closest("button") finds the nearest button element.
  const tombol = event.target.closest("button");

  // STEP 2: If the clicked element is not a button, stop the function.
  if (!tombol) return;

  // STEP 3: Get the category from the button's data-kategori attribute.
  // dataset.kategori reads the value of data-kategori.
  kategoriAktif = tombol.dataset.kategori;

  // STEP 4: Update the category buttons.
  tampilkanTombolKategori();

  // STEP 5: Display projects matching the selected category.
  tampilkanProyek();
});


// (2) INPUT — Search box
// Triggered every time the user changes the search input.

elInputCari.addEventListener("input", (event) => {

  // STEP 1: Get the text typed by the user.
  // event.target.value gets the current input value.
  // trim() removes unnecessary spaces at the beginning and end.
  kataKunci = event.target.value.trim();

  // STEP 2: Filter and display projects based on the keyword.
  tampilkanProyek();
});


// (3) CLICK — Tombol "Lihat detail"
// Event listener dipasang pada parent element (elDaftarProyek).

elDaftarProyek.addEventListener("click", (event) => {

  // STEP 1: Find the button containing the data-id attribute.
  const tombol = event.target.closest("button[data-id]");

  // STEP 2: If no matching button is found, stop the function.
  if (!tombol) return;

  // STEP 3: Get the project ID from the button.
  // dataset.id returns a STRING (e.g. "3").
  // Number() converts it into a NUMBER (e.g. 3).
  // Pass the ID to tampilkanDetail() to display the project details.
  tampilkanDetail(Number(tombol.dataset.id));
});


// (4) CLICK — Close detail panel
document.querySelector("#tutup-detail").addEventListener("click", () => {

  // STEP 1: Hide the project detail panel.
  // hidden = true makes the HTML element invisible.
  elPanelDetail.hidden = true;
});


// (5) CLICK — Change website theme
elTombolTema.addEventListener("click", () => {

  // STEP 1: Toggle the "gelap" CSS class on the <body> element.
  // If the class exists, remove it.
  // If the class does not exist, add it.
  // Returns true if added, false if removed.
  const gelap = document.body.classList.toggle("gelap");

  // STEP 2: Update the button text based on the current theme.
  // If gelap is true, show "Mode terang".
  // Otherwise, show "Mode gelap".
  elTombolTema.textContent = gelap ? "Mode terang" : "Mode gelap";
});


// (6) SUBMIT — Form validation
elForm.addEventListener("submit", (event) => {

  // STEP 1: Prevent the browser's default form submission.
  // Without this, the page may reload.
  event.preventDefault();

  // STEP 2: Get the values entered by the user.
  // value gets the input text.
  // trim() removes unnecessary spaces.
  const nama = document.querySelector("#nama").value.trim();
  const pesan = document.querySelector("#pesan").value.trim();

  // STEP 3: Validate the user's input.
  // Check whether the name is empty OR the message has fewer than 10 characters.
  if (nama === "" || pesan.length < 10) {

    // STEP 4: If validation fails, display an error message.
    elStatusForm.textContent =
      "Nama wajib diisi dan pesan minimal 10 karakter.";

    // Apply CSS classes to style the error message.
    elStatusForm.className = "status-form gagal";

    // Stop the function because the input is invalid.
    return;
  }

  // STEP 5: If validation passes, display a success message.
  // Template literal allows us to insert variables using ${}.
  elStatusForm.textContent =
    `Terima kasih, ${nama}! Pesan Anda (${pesan.length} karakter) sudah dicatat.`;

  // Apply the success CSS class.
  elStatusForm.className = "status-form sukses";

  // STEP 6: Clear all form fields after successful submission.
  elForm.reset();
});


// ---------------------------------------------------------------------
// INITIALIZATION — Menjalankan fungsi saat halaman dibuka
// ---------------------------------------------------------------------

// STEP 1: Display a greeting based on the current hour.
// new Date() gets the current date and time.
// getHours() gets the current hour (0–23).
document.querySelector("#sapaan").textContent =
  sapaanSesuaiJam(new Date().getHours());

// STEP 2: Display the current year.
document.querySelector("#tahun").textContent =
  new Date().getFullYear();

// STEP 3: Display the total number of projects.
document.querySelector("#jumlah-proyek").textContent =
  proyek.length;

// STEP 4: Display the skills section.
tampilanKeahlian();

// STEP 5: Display the category buttons.
tampilkanTombolKategori();

// STEP 6: Display all projects using the default filter settings.
tampilkanProyek();

/* =====================================================================
   TUGAS MANDIRI
   =====================================================================
   1. Ganti seluruh isi halaman dengan profil ANDA sendiri (nama, peran,
      tentang, keahlian, minimal 4 proyek).
   2. Tambahkan section baru "Pendidikan" dengan HTML semantik. Datanya
      disimpan sebagai array of object dan ditampilkan dengan .map().
   3. Tambahkan tombol urutkan proyek A–Z / Z–A.
      Petunjuk: [...hasil].sort((a, b) => a.judul.localeCompare(b.judul))
   4. Tampilkan jumlah keahlian per tingkat, contoh "Mahir: 2", memakai
      .filter(...).length.
   5. (Bonus) Simpan pilihan mode gelap ke localStorage supaya tetap
      tersimpan setelah halaman dimuat ulang.
   ===================================================================== */
