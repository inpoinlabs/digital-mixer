# DIGITAL MIXER

Developed by [Muhammad Dimas Saputro](https://www.facebook.com/mdimas.aresuki)  
Inpoin Labs - Ngawi, Indonesia

Mixer 32 channel yang berjalan di browser dengan Web Audio. Buka `index.html` di browser modern. Gunakan HTTPS atau localhost untuk input mikrofon.

## Mulai

1. Pilih **Input → Select** di CH 01 dan buka file audio. Gunakan headphone bila memilih mikrofon untuk menghindari feedback.
2. Tekan **Play**. Naikkan fader CH 01 dan MASTER perlahan dari −∞ dB.
3. Klik nama channel untuk mengganti label, mengatur gain, EQ parametrik empat band, dan kiriman echo.
4. Pilih bank CH 01–08, CH 09–16, CH 17–24 atau CH 25–32. Geser area channel pada layar kecil.

## Kontrol konsol

Geser fader secara vertikal. Skala menyediakan ruang lebih banyak untuk penyetelan di dekat 0 dB. Batas atas tetap +6 dB. Angka di bawah fader adalah level setelan. Meter LED 24 segmen menunjukkan puncak sinyal sebelum fader channel dan sesudah master. Grafik spektrum EQ mengikuti sinyal yang masuk.

Klik strip untuk memilih channel. **Sends** mengatur kiriman AUX dan FX untuk channel tersebut. Tombol salin dan tempel menyalin pengaturan DSP. **Settings** menampilkan status penyimpanan dan perangkat audio.

## Tema dan Master L/R

Prism Light adalah tema awal. Klik **Dark** di bagian atas untuk beralih ke Aurora Neon dan **Light** untuk kembali. Browser menyimpan pilihan tema di perangkat ini.

Setiap bus punya dua fader master. Dengan **LINK ON**, salah satu fader menggerakkan keduanya. Pilih **LINK OFF** untuk mengatur kiri dan kanan secara terpisah. Saat ditautkan kembali, keduanya mengikuti nilai yang lebih rendah. Pasang ke dua port untuk mendengar kanal L dan R secara terpisah. Direct Out tetap melewati master.

Mixer memuat setelan dan scene 16 channel lama ke CH 01–16 dengan master tertaut. CH 17–32 dimulai pada −∞. Jumlah input fisik mengikuti perangkat dan dukungan browser.

## Panel mixer

- **Channel** mengatur trim, polaritas, delay, HPF/LPF Butterworth 6–48 dB/oct, stereo link, preset dan salin/tempel parameter. Tekan nama strip untuk membuka EQ.
- **Dynamics** menyediakan gate dengan hold dan range, HPF sidechain, de-esser, kompresor, kurva dan meter reduksi gain.
- **Output** memproses MAIN dan enam AUX secara independen. Ada crossover, PEQ 8 band, GEQ 31 band, polaritas, delay hingga 1 detik, dynamics dan limiter Peak/RMS. Peak mengukur sampel. Uji threshold dengan gain rendah. Auto-notch eksperimental dapat salah mengenali nada musik yang panjang sebagai feedback.
- **Groups** menyediakan 4 DCA, 4 mute group, 2 subgroup, 2 matrix, send AUX pre/post, custom layer dan talkback. Pilih port USB kosong untuk CUE agar PFL/AFL hanya terdengar di headphone. Tanpa CUE, SOLO setelah konfirmasi memengaruhi mix utama dan AUX.
- **FX** memiliki 4 slot dengan send per channel dan return ke MAIN. Tersedia Hall, Plate, Room, Stereo Delay, Ping Pong, Chorus, Flanger, Phaser, Pitch Shifter, Exciter dan Subharmonic.
- **Meters** dan **Analyzer** menampilkan level, reduksi gain, spektrum, spektrogram, fase dan perkiraan LUFS momentary. Untuk pengukuran terkalibrasi, verifikasi dengan meter referensi.
- **Scenes** menyediakan 4 slot lokal, ekspor/impor JSON dan undo/redo parameter. Sesudah impor, periksa tujuan output dan level sebelum membuka suara.
- **Studio** menyediakan generator sine, pink/white noise, layar penuh, pengunci kontrol, MIDI Learn untuk fader (CC) dan status mesin audio.
- **Recorder** merekam hingga 32 input dan MAIN LR ke WAV stereo terpisah dengan waktu mulai yang sama. Pilih PCM 16-bit, PCM 24-bit atau float 32-bit.

Gunakan versi HTTPS dan periksa **Studio → AudioWorklet OK**. Setelah cache offline aktif, antarmuka bisa dibuka tanpa jaringan di profil yang sama. Izin perangkat dan ketersediaan input/output, MIDI dan instalasi PWA bergantung pada browser dan sistem operasi. Phantom power +48 V diatur pada perangkat audio. Uji pemetaan, latensi dan stabilitas dengan perangkat sebenarnya sebelum penggunaan live.

## Simpan otomatis

Mixer menyimpan perubahan di penyimpanan lokal browser. Setelah refresh, fader, PAN, mute, solo, nama, EQ, efek, bus, pilihan perangkat dan pemetaan USB akan dipulihkan di profil browser yang sama. Lihat indikator di Settings. Slot Scenes manual tetap terpisah. Reset mixer juga memperbarui setelan otomatis.

Mode **Parametric** mendukung seret titik grafik, sedangkan **Tone Control** menyediakan Gain, High, Mid dan Low. Gain input digunakan di kedua mode.

Pilihan perangkat, pasangan kabel virtual dan nomor port disimpan di profil browser yang sama. Saat halaman di-refresh atau dibuka kembali setelah browser ditutup, mixer otomatis mencoba menyambungkan kembali soundcard, kabel virtual, dan mikrofon yang sebelumnya aktif. Audio Off dan Mute tetap dihormati. Jika browser menahan pemutaran, klik **Aktifkan audio** sekali. Matikan audio sebelum menutup halaman jika tidak ingin mikrofon aktif kembali. Jika ID perangkat berubah, mixer mencoba mencocokkan nama perangkat yang unik. Jika perangkat belum tersedia atau izin ditolak, periksa **Routing** dan buka output setelah memeriksa level. Pilihan baru yang belum diterapkan tetap tersimpan di daftar perangkat. File lokal dan berbagi audio tab perlu dipilih ulang. Menghapus data situs menghapus pengaturan.

Kontrol Play dan Pause muncul saat ada file lokal. Pada layar lebar, pilih MAIN LR atau AUX di samping master. Pada layar kecil gunakan menu bus di atas.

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
- Input → Gain → Filter dan delay → EQ → Dynamics → PAN → meter channel. Setiap bus memiliki fader kiriman dan master sendiri. Mute channel, EQ dan PAN berlaku di semua bus.
- **Direct Out** menggantikan tujuan MAIN dan mengikuti fader channel pada MAIN, tanpa master atau echo. Off di kolom OUTPUT hanya memutus MAIN dan Direct Out. Kiriman AUX tetap independen. Gunakan Mute semua untuk membisukan seluruh output.
- OUT tunggal merata-ratakan sinyal kiri dan kanan sesudah PAN. Pasangan OUT mempertahankan stereo. Sinyal dengan tujuan sama dijumlahkan, jadi sisakan headroom.
- Satu input multichannel bersama dan satu perangkat output aktif. Hingga 32 strip dan hingga 32 jalur perangkat sesuai laporan browser. Hanya port yang tersedia lewat Web Audio dan MediaDevices yang bisa dipilih. Jika hanya 2 OUT terlihat, tidak ada jalur 3–8 independen di konfigurasi itu. Nomor port dan urutan fisik perlu diverifikasi dengan perangkat asli.
- Scenes menyimpan parameter lokal termasuk tujuan CUE dan matrix, tanpa file atau izin mikrofon. Audio diproses di perangkat. Latensi bergantung pada sistem dan browser.

## Kontrol dan grafik Output

- Arahkan kursor ke fader, knob, PAN atau slider lalu gulir roda mouse. Tahan Shift untuk langkah terkecil.
- **Crossover** menampilkan respons filter dan spektrum setelah crossover. Geser titik HPF atau LPF saat filter aktif.
- **PEQ 8** menampilkan delapan titik yang bisa digeser untuk mengubah frekuensi dan gain. Gulir roda mouse di atas titik untuk mengatur Q.
- **GEQ 31** menampilkan LED per band setelah EQ, sebelum fader master. Skala kiri menunjukkan posisi gain ±12 dB dan level spektrum −60 hingga 0 dBFS. Klik dua kali fader untuk kembali ke 0 dB.


## Rekaman multitrack

1. Atur input di Routing. Tekan **R** pada strip yang ingin direkam atau pilih trek di **Recorder**. MAIN LR dipilih pada penggunaan pertama. Pilihan trek, format dan titik input diingat di profil yang sama.
2. Pilih **Pre-EQ** untuk sumber asli, **Post-EQ** setelah EQ sebelum dinamika, atau **Post-Fader** setelah PAN, mute dan fader MAIN tiap channel. Titik ini berlaku untuk semua input. Trek MAIN LR selalu setelah master.
3. Untuk rekaman panjang pilih **Pilih folder SSD / HDD** dan izinkan penulisan di browser desktop yang mendukung pemilihan folder. Pilih ulang lokasi setelah membuka halaman baru. Periksa estimasi GB per jam. Pada 48 kHz, 33 trek stereo 24-bit memakai sekitar 34,2 GB per jam.
4. Tekan **Record** dan periksa gelombang tiap trek. Biarkan halaman tetap terbuka dan komputer tetap aktif. Tekan **Stop & simpan take** dan tunggu konfirmasi sebelum mencabut drive.
5. Buka **Mix.rpp** di REAPER dari subfolder sesi. MAIN LR dibisukan di proyek saat ada stem lain untuk menghindari penggandaan suara. Untuk Cubase impor segmen Broadcast WAV per trek pada sample rate sesi dan gunakan posisi waktu asal dari metadata BWF. Tidak ada file CPR khusus Cubase.

Mode folder membagi setiap trek menjadi segmen hingga 60 detik, mengikuti ruang sementara yang tersedia. Tidak ada batas waktu tetap. Durasi bergantung pada kapasitas, izin, kuota browser dan kecepatan penulisan. Setiap segmen yang selesai sudah berupa WAV. Sambil merekam, browser menyimpan cadangan lokal bagian aktif sekitar tiap detik. Sesudah tab terputus, buka kembali situs dengan profil yang sama dan gunakan **Recorder → Pulihkan WAV + RPP**. Izinkan akses kembali ke folder asli. Bagian terakhir yang belum dicadangkan dapat hilang. Jangan hapus data situs sebelum pemulihan. Uji dengan perangkat asli sebelum acara.

Mode RAM dibatasi 128 MiB atau 120 detik, mana yang tercapai dahulu. Virtual soundcheck memakai trek input di RAM. Unduh WAV dan Mix.rpp ke folder yang sama sebelum refresh atau merekam lagi. Mode ini tidak menyimpan cadangan audio.

## Virtual Soundcheck dari SSD

- Buka **Recorder → Buka sesi SSD** dan pilih satu subfolder sesi **Mix-…** yang berisi WAV. Segera setelah merekam ke folder, gunakan **Putar take terakhir**. File proyek REAPER tidak diperlukan.
- Mixer membaca nomor pada nama WAV. Misalnya, CH-12-0001.wav dan CH-12-0002.wav masuk ke CH 12. Segmen diurutkan menurut waktu sampel BWF. MAIN LR dilewati agar mix tidak terdengar dua kali. Rekaman yang hanya berisi MAIN LR tidak dapat dipisah kembali.
- Input live semua channel dibisukan selama playback, termasuk saat jeda. Tutup panel untuk mengatur EQ, dinamika, fader, dan routing. Pengaturan mix saat ini tetap berlaku. Gunakan rekaman **Pre-EQ** agar pemrosesan EQ dan fader tidak diterapkan dua kali.
- Klik **Soundcheck** untuk jeda, melanjutkan, menggeser posisi, mengulang dari awal atau **Stop • Kembali live**. Input live kembali saat Stop, akhir rekaman, atau jika pembacaan gagal. Periksa level sebelum kembali live.
- Browser membaca WAV bertahap. Jaga SSD tetap terhubung dan jangan ubah file ketika diputar. Gunakan satu sesi berisi WAV stereo keluaran mixer dengan sample rate dan durasi yang sama. Jika segmen hilang atau bertumpang tindih, periksa isi folder dan jalankan pemulihan rekaman bila tersedia.

## Studio → Audio • Performance

Pengaturan performa disimpan di browser. Saat pertama dipakai Low Latency, Performance Mode, Auto DSP Bypass, Adaptive Buffer dan GPU Analyzer aktif. Screen Wake Lock bersifat opsional.

- **Mode audio** memiliki tiga pilihan. Low Latency meminta buffer interaktif dan target input 2,66 ms. Ultra Low meminta buffer keluaran dan input 2,66 ms secara eksplisit. Mode eksperimental ini dapat meningkatkan dropout. Balanced meminta buffer keluaran 20 ms dan target input 25 ms. Semua nilai tersebut adalah permintaan ke browser. Setelah mengganti mode, selesaikan rekaman, simpan take RAM dan muat ulang halaman. Browser, sistem operasi dan driver menentukan latensi aktual.
- **Performance Mode** mengurangi frekuensi tampilan meter, FFT dan grafik. Jika terdeteksi dropout, beban grafik berkurang lagi selama 15 detik. Meter di belakang dialog dihentikan sementara. Pemrosesan audio tetap berjalan. Matikan untuk resolusi spektrum rendah yang lebih rinci.
- **Auto DSP Bypass** melewati EQ channel yang datar, band PEQ output 0 dB dan efek yang tidak terdengar. Limiter aktif tetap bekerja. Meter peak dan limiter stereo Peak tanpa dinamika lain menggunakan WebAssembly bila tersedia, dengan jalur JavaScript sebagai cadangan.
- **Adaptive Buffer** mengatur jumlah audio yang dibaca lebih awal dari SSD saat Virtual Soundcheck. Besarnya menyesuaikan waktu baca dan jumlah channel. Input mikrofon live tidak melewati buffer SSD. Jika pembacaan terlambat, mixer mencoba menjadwalkan ulang dua kali. Jika tetap gagal, soundcheck berhenti dan input live kembali.
- **GPU Analyzer** menggunakan WebGL 2 untuk batang RTA pada Analyzer dan Output. Canvas 2D tersedia sebagai cadangan. Akselerasi fisik bergantung pada browser dan driver grafis.
- **Screen Wake Lock** meminta layar tetap menyala saat audio aktif dan halaman terlihat. Perangkat bisa menolak atau mencabut izin. Periksa status layar di Studio.

### Membaca indikator

CPU UI memperkirakan porsi waktu untuk kontrol, sinkronisasi parameter dan pembaruan tampilan yang diukur. DSP Worklet memperkirakan porsi waktu audio yang digunakan callback mixer dari jam lokal. Keduanya tidak mencakup seluruh CPU komputer, node audio bawaan, atau beban driver. Dropout audio menghitung kejadian underrun yang dilaporkan browser. Putus SSD menghitung keterlambatan jadwal soundcheck. Tanda — berarti statistik tidak tersedia. Reset counter memulai hitungan lokal baru.

Base latency dan Output latency hanya menggambarkan sisi keluaran. Untuk mengukur jalur pulang-pergi, putar musik melalui OUT 1 dan kembalikan ke channel input khusus melalui loopback perangkat. Matikan direct monitoring, aktifkan Mute di channel return dan pastikan Solo mati. Di Studio buka **Ukur latency pulang-pergi**, pilih channel itu lalu klik **Ukur loopback**. Mixer mencocokkan sinyal tanpa mengirim nada tambahan. Pengukuran memerlukan sinyal yang cukup bervariasi dan hanya mencari jeda hingga 500 ms. Sinyal hening atau periodik dapat ditolak. Uji dengan perangkat dan jumlah channel sebenarnya sebelum acara.


### Uji 32 channel di PC

1. Pilih **Studio → Audio • Performance → Mode audio**. Mulai dengan Low Latency. Setelah mengganti mode, amankan rekaman sebelum refresh.
2. Jalankan sumber audio di setiap channel dan aktifkan pemrosesan yang akan dipakai. Klik **Uji 60 detik**, tutup panel dan gunakan mixer seperti biasa. Pertahankan tab aktif. Uji ini tidak mengeluarkan nada tambahan atau mengubah level.
3. Kembali ke Studio. Periksa rentang jumlah channel yang memiliki sinyal pre-fader, jumlah underrun dan estimasi latensi keluaran browser. Jumlah channel disampel sekitar sekali per detik dengan ambang −80 dBFS. Uji tidak menghapus counter utama dan tidak menghitung dropout sebelum dimulai.
4. Jika uji stabil, coba Ultra Low dan bandingkan dengan kondisi yang sama. Gunakan Low Latency atau Balanced bila angka dropout meningkat. Latensi output bukan hasil pengukuran pulang-pergi. Verifikasi loopback dan lakukan uji sepanjang durasi acara sebelum penggunaan live.
