"""
=====================================================================
 PYTHON FULLSTACK AI ENGINEER — Kelas Santai (kelas.kelasantai.online)
 Modul 3 — Frontend dengan Next.js
 Pertemuan 16 : DASAR WEB FRONTEND (HTML, CSS, JS)
=====================================================================
 Mulai Modul 3, file praktik utama BUKAN lagi .py, melainkan:
     praktik_pertemuan_16/index.html   (struktur)
     praktik_pertemuan_16/style.css    (tampilan)
     praktik_pertemuan_16/script.js    (perilaku)

 File .py ini hanya ALAT BANTU: menjalankan server statis lokal untuk
 folder tersebut, supaya halaman dibuka lewat http:// (seperti situs
 sungguhan) dan bukan lewat file://.

 Cara pakai (tidak perlu install apa pun — hanya library bawaan Python):
     python praktik_pertemuan_16.py
     python praktik_pertemuan_16.py 8080      # jika port 8000 terpakai

 Lalu buka http://127.0.0.1:8000 — tekan Ctrl+C untuk berhenti.

 Hubungan dengan Modul 1: di Pertemuan 4 Anda membuat SERVER yang
 mengirim JSON. Server di bawah ini mengirim FILE (HTML, CSS, JS);
 browser-lah yang menyusunnya menjadi halaman.
=====================================================================
"""

import sys
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

FOLDER = Path(__file__).resolve().parent / "praktik_pertemuan_16"
FILE_WAJIB = ["index.html", "style.css", "script.js"]


class HandlerTanpaCache(SimpleHTTPRequestHandler):
    """Sama seperti handler bawaan, tetapi melarang browser menyimpan cache.

    Tanpa ini, perubahan pada style.css / script.js kadang tidak langsung
    terlihat saat halaman dimuat ulang.
    """

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def periksa_folder():
    """Memastikan folder dan ketiga file praktik ada. Mengembalikan daftar yang hilang."""
    if not FOLDER.is_dir():
        return [str(FOLDER)]
    return [nama for nama in FILE_WAJIB if not (FOLDER / nama).is_file()]


def jalankan(port=8000):
    hilang = periksa_folder()
    if hilang:
        print("File/folder berikut tidak ditemukan:")
        for nama in hilang:
            print(f"  - {nama}")
        print("Pastikan folder 'praktik_pertemuan_16' berada di sebelah file .py ini.")
        return 1

    handler = partial(HandlerTanpaCache, directory=str(FOLDER))
    try:
        server = ThreadingHTTPServer(("127.0.0.1", port), handler)
    except OSError:
        print(f"Port {port} sedang dipakai. Coba: python {Path(__file__).name} {port + 1}")
        return 1

    alamat = f"http://127.0.0.1:{port}"
    print("=" * 62)
    print(" Pertemuan 16 — Dasar Web Frontend (HTML, CSS, JS)")
    print(f" Folder  : {FOLDER}")
    print(f" Alamat  : {alamat}")
    print(" Berhenti: Ctrl+C")
    print("=" * 62)
    webbrowser.open(alamat)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    nomor_port = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 8000
    sys.exit(jalankan(nomor_port))
