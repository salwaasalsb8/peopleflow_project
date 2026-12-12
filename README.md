# PeopleFlow HRM — QA Dummy Edition

Prototype HRM PT Space & Co. berbasis HTML, CSS, dan JavaScript. Tidak membutuhkan database, XAMPP, Node.js, atau backend.

## Cara menjalankan
1. Ekstrak folder project.
2. Buka `index.html` langsung di browser atau gunakan Live Server dari VS Code.
3. Login menggunakan email `hrd@pta.co.id`, password `demo123`.
4. Pilih salah satu role: HRD, Master Manager, atau Karyawan. Role Admin dan Payroll sudah dihapus.

## Penyimpanan
Data demo disimpan di `localStorage` browser dengan key `peopleflowQA`. Data hanya tersedia pada browser/perangkat yang sama. Gunakan menu pengaturan browser untuk menghapus data situs jika ingin mengulang demo dari awal.

## Catatan demo
- Data absensi utama dibuat sebagai data dummy tahun 2026 dan dibangkitkan berbeda per tanggal/karyawan.
- Pesan antar-role adalah simulasi lokal. Untuk melihat pesan sebagai penerima, logout lalu login dengan role penerima pada browser yang sama.
- Foto dan bukti lembur disimpan sebagai data URL di localStorage; ukuran file besar dapat memenuhi kuota browser.
- Pemeriksaan fingerprint hanya diagnosis simulasi berdasarkan status yang tercatat; tidak terhubung ke perangkat fisik.
- Slip gaji menggunakan dialog cetak browser; pilih "Save as PDF" untuk menghasilkan PDF.
- Prototype bukan sistem penggajian resmi dan tidak mengirim data ke server.

## Struktur
- `index.html` — halaman dan kerangka aplikasi
- `assets/css/style.css` — gaya visual
- `assets/js/data.js` — data awal dan role
- `assets/js/app.js` — aplikasi inti
- `assets/js/enhancements.js` — fitur QA tambahan dan penyimpanan lokal
- `assets/js/brand-profile.js` — identitas PT Space & Co. dan pengaturan profil akun

## Perubahan QA pada versi ini
- Memperbaiki cakupan fungsi dashboard: sebelumnya dashboard tambahan didefinisikan di luar IIFE, sehingga variabel `records`, `emp`, `db`, dan `departments` tidak dapat diakses saat dashboard dirender. Definisi dashboard kini berada di dalam cakupan data yang benar.
- Menambahkan transisi ringan pada tombol bulan dan grafik.

## Revisi 11 Desember 2026
- Menu Master Manager diisi dashboard ringkasan perusahaan, divisi, absensi, lembur, dan persetujuan cuti/izin.
- Tombol Keluar ditampilkan di header; chip profil di header dapat diklik untuk membuka profil.
- Opsi login Payroll dihapus. Menu internal Payroll tetap ada pada data lama untuk kompatibilitas, tetapi tidak tersedia pada pilihan login.
- Nama akun HRD ditampilkan sebagai Almeida dan Master Manager sebagai Salwa.
- Ditambahkan role Karyawan dengan tampilan mandiri: dashboard, performa/riwayat telat per bulan, slip gaji, pengajuan lembur, serta pengajuan cuti dan izin.
- HRD dan Master Manager dapat menyetujui atau menolak pengajuan cuti/izin. Status disimpan di localStorage browser.
- Semua data dan keputusan tetap dummy/lokal pada browser yang sama; bukan autentikasi atau persetujuan server sungguhan.

## Revisi identitas dan UI/UX terbaru
- Nama perusahaan pada antarmuka dan dokumen demo diperbarui menjadi **PT Space & Co.**; alamat email demo lama dipertahankan agar akun yang sudah dikenal tetap dapat digunakan.
- Warna antarmuka dibuat lebih beragam dengan aksen indigo, ungu, teal, hijau, dan amber tanpa mengubah struktur halaman utama.
- Spasi, ukuran kartu, dan tata letak profil disesuaikan agar lebih nyaman dibaca di desktop maupun layar kecil.
- Profil HRD, Master Manager, dan Karyawan dapat mengubah nama, nomor telepon, email, serta password. Navigasi sidebar dapat dipilih untuk berpindah halaman dengan indikator menu aktif dan transisi ringan. Perubahan tersimpan di localStorage. Jika email/password diubah, gunakan kredensial baru saat login berikutnya.
- Kredensial demo awal: HRD `hrd@pta.co.id`, Master Manager `manager@pta.co.id`, dan Karyawan `karyawan@pta.co.id`; password awal masing-masing `demo123`.

## Revisi QA 11 Desember (lanjutan)
- Profil HRD dan Master Manager mendukung unggah foto formal (maks. 2 MB), edit identitas, dan password.
- Direktori karyawan dibatasi 25 orang; HRD dan Master Manager dapat menghapus karyawan dari daftar aktif. Riwayat absensi historis tetap disimpan.
- Detail karyawan ditata ulang menjadi ringkasan profil, kartu informasi, dan tabel absensi.
- Pengelolaan lembur menyediakan status Ditinjau, Ditolak, dan Disetujui.
- Navigasi Slip Gaji HRD dihilangkan karena slip tersedia dari hasil Payroll; menu slip pribadi Karyawan tetap ada.
- Dashboard Master Manager menampilkan laporan absensi per divisi, lembur, payroll, dan cuti/izin.
- Pesan internal menampilkan nama Almeida (HRD) dan Salwa (Master Manager), satu menu pesan per role, serta badge pesan belum dibaca.
- Seluruh perubahan tetap simulasi lokal menggunakan localStorage.

## Penyesuaian berdasarkan laporan MPPL revisi 12 Desember 2026
- Tiga role: HRD/Payroll, Manajemen, dan Karyawan.
- Karyawan melihat dashboard pribadi, rekap absensi, saldo cuti tahunan 10 hari, pengajuan cuti/izin sakit/izin keperluan, lampiran surat dokter/resep (opsional), pengajuan lembur dengan foto bukti, dan slip gaji.
- HRD/Payroll memproses data karyawan, absensi, cuti/izin, lembur, payroll, dan slip gaji.
- Manajemen memantau dashboard laporan dan grafik kehadiran per divisi.
- Data masih berupa simulasi lokal browser (localStorage), bukan backend produksi.
