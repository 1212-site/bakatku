import { Question } from '../types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Apa yang paling membuatmu tertarik saat melihat sebuah website?",
    options: [
      { id: '1a', text: "Tampilan visual, warna, dan tata letaknya yang estetik.", scores: { UIUX_DESIGNER: 3 } },
      { id: '1b', text: "Kecepatan loading dan fitur-fitur interaktif yang lancar.", scores: { WEB_DEVELOPER: 3 } },
      { id: '1c', text: "Informasi dan data yang disajikan dengan grafik yang jelas.", scores: { DATA_ANALYST: 3 } },
      { id: '1d', text: "Keamanan koneksi dan cara data ditransfer antar server.", scores: { NETWORKING: 3 } },
    ]
  },
  {
    id: 2,
    text: "Kegiatan mana yang paling kamu nikmati di waktu luang?",
    options: [
      { id: '2a', text: "Menggambar, membuat ilustrasi, atau mengedit foto.", scores: { UIUX_DESIGNER: 3 } },
      { id: '2b', text: "Memecahkan teka-teki logika atau mempelajari bahasa baru.", scores: { WEB_DEVELOPER: 3, DATA_ANALYST: 1 } },
      { id: '2c', text: "Menganalisis statistik pertandingan olahraga atau tren belanja.", scores: { DATA_ANALYST: 3 } },
      { id: '2d', text: "Membongkar pasang perangkat atau mengatur konfigurasi WiFi rumah.", scores: { NETWORKING: 3 } },
    ]
  },
  {
    id: 3,
    text: "Saat bekerja dalam tim, peran mana yang paling kamu sukai?",
    options: [
      { id: '3a', text: "Menentukan bagaimana produk akan terlihat dan dirasakan pengguna.", scores: { UIUX_DESIGNER: 3 } },
      { id: '3b', text: "Membangun sistem dan memastikan semuanya berfungsi dengan baik.", scores: { WEB_DEVELOPER: 3 } },
      { id: '3c', text: "Meneliti masalah dan mencari solusi berdasarkan bukti nyata.", scores: { DATA_ANALYST: 3 } },
      { id: '3d', text: "Memastikan semua anggota tim bisa terhubung dengan aman dan lancar.", scores: { NETWORKING: 3 } },
    ]
  },
  {
    id: 4,
    text: "Apa pendapatmu tentang angka dan matematika?",
    options: [
      { id: '4a', text: "Angka itu membosankan, aku lebih suka bentuk dan warna.", scores: { UIUX_DESIGNER: 2 } },
      { id: '4b', text: "Matematika itu oke, terutama saat diaplikasikan ke logika program.", scores: { WEB_DEVELOPER: 2 } },
      { id: '4c', text: "Aku sangat suka mengolah angka untuk menemukan pola tersembunyi.", scores: { DATA_ANALYST: 4 } },
      { id: '4d', text: "Aku lebih suka matematika terapan seperti aljabar boolean dan logika sistem.", scores: { NETWORKING: 3 } },
    ]
  },
  {
    id: 5,
    text: "Bagaimana cara kamu memecahkan masalah?",
    options: [
      { id: '5a', text: "Berempati dengan orang lain dan mencari cara yang paling nyaman bagi mereka.", scores: { UIUX_DESIGNER: 3 } },
      { id: '5b', text: "Mencari solusi teknis yang efisien dan bisa diimplementasikan segera.", scores: { WEB_DEVELOPER: 3 } },
      { id: '5c', text: "Mengumpulkan semua data yang ada dulu, lalu mengambil kesimpulan.", scores: { DATA_ANALYST: 3 } },
      { id: '5d', text: "Melacak rute masalah dari ujung ke ujung untuk menemukan titik putusnya.", scores: { NETWORKING: 3 } },
    ]
  },
  {
    id: 6,
    text: "Tools apa yang paling ingin kamu kuasai?",
    options: [
      { id: '6a', text: "Figma, Adobe XD, atau Sketch.", scores: { UIUX_DESIGNER: 4 } },
      { id: '6b', text: "VS Code, React, atau Node.js.", scores: { WEB_DEVELOPER: 4 } },
      { id: '6c', text: "Python, SQL, atau Tableau.", scores: { DATA_ANALYST: 4 } },
      { id: '6d', text: "Wireshark, Cisco IOS, atau AWS.", scores: { NETWORKING: 4 } },
    ]
  },
  {
    id: 7,
    text: "Apa yang paling membuatmu puas setelah menyelesaikan tugas?",
    options: [
      { id: '7a', text: "Melihat orang lain senang menggunakan hasil karyaku yang cantik.", scores: { UIUX_DESIGNER: 3 } },
      { id: '7b', text: "Melihat kode yang aku buat berjalan tanpa error sama sekali.", scores: { WEB_DEVELOPER: 3 } },
      { id: '7c', text: "Berhasil membuktikan sebuah hipotesis dengan data yang valid.", scores: { DATA_ANALYST: 3 } },
      { id: '7d', text: "Melihat sebuah jaringan yang kompleks terhubung sempurna dan aman.", scores: { NETWORKING: 3 } },
    ]
  }
];
