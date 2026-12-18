# Inpoin Digital Mixer

Mixer 16 channel yang berjalan di browser dengan Web Audio. Buka `index.html` di browser modern. Gunakan HTTPS atau localhost untuk input mikrofon.

## Mulai

1. Pilih **+ Input** di CH 01 dan buka file audio. Gunakan headphone bila memilih mikrofon untuk menghindari feedback.
2. Tekan **Play**. Naikkan fader CH 01 dan MASTER perlahan dari −∞ dB.
3. Klik nama channel untuk mengganti label, mengatur gain, kompresor 4:1, EQ parametrik empat band, dan kiriman echo.
4. Gunakan CH 09–16 untuk bank kedua. Geser area channel pada layar kecil.

## Simpan otomatis

Mixer menyimpan perubahan di penyimpanan lokal browser. Setelah refresh, fader, PAN, mute, solo, nama, EQ, efek, bus, pilihan perangkat dan pemetaan USB akan dipulihkan di profil browser yang sama. Lihat indikator di bawah mixer. Slot Scenes manual tetap terpisah. Reset mixer juga memperbarui setelan otomatis.

Mode **Parametric** mendukung seret titik grafik, sedangkan **Tone Control** menyediakan Gain, High, Mid dan Low. Gain input digunakan di kedua mode.

File dan aliran audio tidak disimpan. Klik ↻ Input untuk memilih ulang file, mikrofon atau berbagi audio. Di Routing, hubungkan kembali perangkat input USB agar pemetaan IN yang cocok kembali aktif. Jika memakai output khusus, klik Terapkan output dan periksa level sebelum membuka output. Saat perangkat belum tersedia, mixer tidak mengalihkan suara ke perangkat lain secara otomatis. Menghapus data situs akan menghapus pengaturan.

## Routing USB

1. Sambungkan interface, kecilkan volume amplifier dan gunakan headphone. Klik **Routing → Hubungkan input**. Izinkan akses mikrofon agar browser menampilkan nama perangkat. Jika perlu, pilih interface yang benar lalu hubungkan lagi.
2. Pilih perangkat output, klik **Terapkan output**. Jika pemilih output dinonaktifkan, jadikan interface sebagai output sistem terlebih dahulu. Pemetaan port yang tersedia dipertahankan. Langkah ini mengaktifkan mode **USB I/O**.
3. Pada tabel channel, tetapkan IN dan tujuan setiap channel. **Input 1:1** memasangkan IN 1 ke CH 01, IN 2 ke CH 02, dan seterusnya. Tombol **Direct Out 1:1** melepas MAIN dan AUX dari port fisik dan mengirim tiap CH ke nomor OUT yang sama. Channel tanpa port disetel Off.
4. Klik **Buka output** setelah memeriksa level. Nyalakan Audio jika belum aktif. Naikkan fader perlahan. Perubahan port di mode USB mematikan suara sementara.
5. Saat selesai, klik **Lepas** pada bagian INPUT. Melepas satu channel saja tidak menutup input bersama. Tombol Audio Off menangguhkan pemrosesan tanpa melepas perangkat.

### Contoh interface 4 input dan 8 output

| Sumber | Tujuan |
| --- | --- |
| IN 1–4 | CH 01–04 |
| MAIN LR | OUT 1/2 |
| AUX 1–4 | OUT 3–6 |
| CH 03 dan CH 04 | Direct OUT 7 dan OUT 8 |

Untuk contoh ini, matikan pemetaan AUX 5 dan 6 supaya sinyalnya tidak bercampur dengan Direct Out 7 dan 8. CH 03 dan CH 04 keluar langsung tanpa masuk MAIN. Naikkan fader channel dan master untuk setiap AUX yang digunakan.

### Alur dan batasan

- **Stereo** memantau satu bus terpilih. **USB I/O** mengirim semua bus yang dipetakan sekaligus. Berpindah bus hanya mengubah fader, meter master dan analyzer yang ditampilkan.
- Input → Gain → PEQ → Compressor → PAN → meter channel. Setiap bus memiliki fader kiriman dan master sendiri. Solo, mute channel, EQ dan PAN berlaku di semua bus.
- **Direct Out** menggantikan tujuan MAIN dan mengikuti fader channel pada MAIN, tanpa master atau echo. Off di kolom OUTPUT hanya memutus MAIN dan Direct Out. Kiriman AUX tetap independen. Gunakan Mute semua untuk membisukan seluruh output.
- OUT tunggal merata-ratakan sinyal kiri dan kanan sesudah PAN. Pasangan OUT mempertahankan stereo. Sinyal dengan tujuan sama dijumlahkan, jadi sisakan headroom.
- Satu input multichannel bersama dan satu perangkat output aktif. Hingga 16 strip dan hingga 32 jalur perangkat sesuai laporan browser. Hanya port yang tersedia lewat Web Audio dan MediaDevices yang bisa dipilih. Jika hanya 2 OUT terlihat, tidak ada jalur 3–8 independen di konfigurasi itu. Nomor port dan urutan fisik perlu diverifikasi dengan perangkat asli.
- Scenes menyimpan parameter lokal tanpa pemetaan hardware, file atau izin mikrofon. Audio diproses di perangkat. Latensi bergantung pada sistem dan browser.
