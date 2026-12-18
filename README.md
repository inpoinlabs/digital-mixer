# Inpoin Digital Mixer

Mixer 16 channel yang berjalan di browser dengan Web Audio. Buka `index.html` di browser modern. Gunakan HTTPS atau localhost untuk input mikrofon.

## Mulai

1. Pilih **+ Input** di CH 01 dan buka file audio. Gunakan headphone bila memilih mikrofon untuk menghindari feedback.
2. Tekan **Play**. Naikkan fader CH 01 dan MASTER perlahan dari −∞ dB.
3. Klik nama channel untuk mengganti label, mengatur gain, kompresor 4:1, EQ parametrik empat band, dan kiriman echo.
4. Gunakan CH 09–16 untuk bank kedua. Geser area channel pada layar kecil.

## Alur sinyal

Input → Gain → PEQ → Compressor → Pan → Meter channel → Fader mix aktif → Master stereo → Analyzer → Output browser.

- MAIN LR dan enam AUX memiliki level masing-masing. Memilih bus mengganti mix yang terdengar di satu output stereo. Tidak ada output fisik multichannel terpisah.
- Solo, mute, EQ, gain dan pan channel berlaku untuk semua bus. Echo hanya untuk MAIN LR.
- Gunakan **Lepas input** untuk menghentikan mikrofon. Tombol audio menangguhkan pemrosesan tanpa melepas perangkat.
- Scenes menyimpan parameter lokal di browser. File audio dan izin mikrofon tidak disimpan dalam scene. Aplikasi tidak mengunggah audio.
- Latensi bergantung perangkat dan browser. Pemutaran file secara bersamaan tidak menjamin sinkronisasi presisi sampel.
