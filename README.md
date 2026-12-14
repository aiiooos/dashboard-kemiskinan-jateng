# Kemiskinan di Jawa Tengah

Dashboard satu halaman ini menjawab tiga pertanyaan. Bagaimana tingkat kemiskinan Jawa Tengah berubah sejak 2020? Di mana penduduk miskin tinggal? Kabupaten/kota mana yang memiliki persentase atau jumlah penduduk miskin tertinggi pada Maret 2024?

**Link deployment Vercel** — [Isi dengan URL Production setelah deployment].

## Dataset

Data bersumber dari Susenas yang diterbitkan BPS Provinsi Jawa Tengah dalam *Data dan Informasi Kemiskinan Provinsi Jawa Tengah 2020–2024*, 26 Maret 2025. Lampiran 1 memuat persentase penduduk miskin provinsi. Lampiran 1 dan 2 memuat jumlah serta komposisi menurut daerah tempat tinggal. Lampiran 9 memuat data 35 kabupaten/kota untuk Maret 2024. Angka yang ditampilkan pada grafik garis selalu berasal dari bulan Maret agar periode pengamatan konsisten. [Publikasi resmi BPS Jawa Tengah](https://jateng.bps.go.id/id/publication/2025/03/26/f4a6bac95f32e1ab4eee02a9/data-dan-informasi-kemiskinan-provinsi-jawa-tengah-2020-2024.html)

Data yang digunakan tersimpan di [data/kemiskinan.js](data/kemiskinan.js). Kolom `ribu` menyatakan ribu jiwa. Kolom `persen` menyatakan persentase penduduk miskin terhadap seluruh penduduk pada wilayah tersebut.

## Visualisasi

| Grafik | Cara membaca |
| --- | --- |
| Line chart | Sumbu mendatar menunjukkan tahun, sedangkan sumbu tegak menunjukkan persentase penduduk miskin provinsi. Dari Maret 2023 ke Maret 2024, angkanya turun dari 10,77% menjadi 10,47%, atau 0,30 poin persentase. |
| Pie chart | Setiap irisan menunjukkan bagian dari seluruh penduduk miskin provinsi pada Maret 2024. Perkotaan mencakup 1.835,51 ribu jiwa (49,55%) dan perdesaan 1.868,82 ribu jiwa (50,45%). Jenis daerah tempat tinggal mengikuti klasifikasi BPS. |
| Bar chart | Lima wilayah diurutkan dari nilai tertinggi. Gunakan **Urutkan berdasarkan** untuk beralih dari persentase ke jumlah. Kebumen memiliki persentase tertinggi (15,71%), sedangkan Brebes memiliki jumlah terbesar (283,28 ribu jiwa). |

## Menjalankan dashboard

1. Unduh atau klon repository, lalu buka `index.html` menggunakan browser.
2. Gerakkan kursor atau ketuk grafik untuk melihat nilai. Ganti indikator pada grafik batang untuk membandingkan peringkat.
3. Untuk deployment, letakkan isi proyek di root repository GitHub. Di Vercel, impor repository sebagai proyek baru, pilih preset **Other**, gunakan root proyek dengan `index.html`, kosongkan Build Command, lalu pilih **Deploy**. Salin URL Production yang bisa dibuka tanpa login ke bagian tautan di atas.

Proyek menggunakan HTML, CSS, JavaScript, dan Chart.js 4.4.9. Berkas Chart.js dan font tersedia di dalam proyek sehingga halaman juga dapat dibuka secara lokal. Lisensi bawaan tersedia dalam folder `vendor/` dan `fonts/`.

## Tampilan dashboard

Tangkapan layar dari pengujian lokal tersedia dalam versi [desktop](docs/dashboard-desktop.png) dan [ponsel (emulasi browser)](docs/dashboard-smartphone.png).
