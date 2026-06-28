// data/data.ts
export type MataKuliah = {
  id: string;
  kode: string;
  nama: string;
  sks: number;
  dosen: string;
};

export type Pertemuan = {
  id: string;
  mataKuliahNama: string;
  pertemuanKe: number;
  topik: string;
  tanggal: string;
};

export type JadwalItem = {
  id: string;
  mataKuliah: string;
  ruangan: string;
  jamMulai: string;
  jamSelesai: string;
};

export type JadwalSection = {
  hari: string;
  data: JadwalItem[];
};

export const mataKuliahList: MataKuliah[] = [
  { id: "mk1", kode: "TIF301", nama: "Pemrograman Mobile",        sks: 3, dosen: "Dr. Andi Susanto, M.Kom" },
  { id: "mk2", kode: "TIF302", nama: "Basis Data Lanjut",         sks: 3, dosen: "Dr. Budi Hartono, M.T" },
  { id: "mk3", kode: "TIF303", nama: "Jaringan Komputer",         sks: 2, dosen: "Ir. Citra Dewi, M.Kom" },
  { id: "mk4", kode: "TIF304", nama: "Kecerdasan Buatan",         sks: 3, dosen: "Prof. Dian Rahayu, Ph.D" },
  { id: "mk5", kode: "TIF305", nama: "Rekayasa Perangkat Lunak",  sks: 2, dosen: "Dr. Eko Prasetyo, M.T" },
];

export const pertemuanList: Pertemuan[] = [
  { id: "p1",  mataKuliahNama: "Pemrograman Mobile",       pertemuanKe: 1,  topik: "Pengenalan React Native & Expo",        tanggal: "2 Sep 2025" },
  { id: "p2",  mataKuliahNama: "Pemrograman Mobile",       pertemuanKe: 2,  topik: "Komponen Dasar & StyleSheet",           tanggal: "9 Sep 2025" },
  { id: "p3",  mataKuliahNama: "Basis Data Lanjut",        pertemuanKe: 1,  topik: "Review SQL & Normalisasi",              tanggal: "3 Sep 2025" },
  { id: "p4",  mataKuliahNama: "Basis Data Lanjut",        pertemuanKe: 2,  topik: "Stored Procedure & Trigger",            tanggal: "10 Sep 2025" },
  { id: "p5",  mataKuliahNama: "Jaringan Komputer",        pertemuanKe: 1,  topik: "Model OSI & TCP/IP",                    tanggal: "4 Sep 2025" },
  { id: "p6",  mataKuliahNama: "Jaringan Komputer",        pertemuanKe: 2,  topik: "Subnetting & CIDR",                     tanggal: "11 Sep 2025" },
  { id: "p7",  mataKuliahNama: "Kecerdasan Buatan",        pertemuanKe: 1,  topik: "Pengantar AI & Machine Learning",       tanggal: "5 Sep 2025" },
  { id: "p8",  mataKuliahNama: "Kecerdasan Buatan",        pertemuanKe: 2,  topik: "Algoritma Pencarian (BFS & DFS)",       tanggal: "12 Sep 2025" },
  { id: "p9",  mataKuliahNama: "Rekayasa Perangkat Lunak", pertemuanKe: 1,  topik: "SDLC & Metodologi Agile",              tanggal: "5 Sep 2025" },
  { id: "p10", mataKuliahNama: "Rekayasa Perangkat Lunak", pertemuanKe: 2,  topik: "Use Case Diagram & User Story",         tanggal: "12 Sep 2025" },
  { id: "p11", mataKuliahNama: "Pemrograman Mobile",       pertemuanKe: 3,  topik: "Navigation dengan Expo Router",         tanggal: "16 Sep 2025" },
  { id: "p12", mataKuliahNama: "Basis Data Lanjut",        pertemuanKe: 3,  topik: "Optimasi Query & Indexing",             tanggal: "17 Sep 2025" },
];

export const jadwalPerHari: JadwalSection[] = [
  {
    hari: "Senin",
    data: [
      { id: "j1", mataKuliah: "Pemrograman Mobile",       ruangan: "Lab Komputer A", jamMulai: "08:00", jamSelesai: "10:30" },
      { id: "j2", mataKuliah: "Kecerdasan Buatan",        ruangan: "Ruang 301",      jamMulai: "13:00", jamSelesai: "14:40" },
    ],
  },
  {
    hari: "Selasa",
    data: [
      { id: "j3", mataKuliah: "Basis Data Lanjut",        ruangan: "Lab Komputer B", jamMulai: "09:00", jamSelesai: "11:30" },
      { id: "j4", mataKuliah: "Rekayasa Perangkat Lunak", ruangan: "Ruang 204",      jamMulai: "13:00", jamSelesai: "14:40" },
    ],
  },
  {
    hari: "Rabu",
    data: [
      { id: "j5", mataKuliah: "Jaringan Komputer",        ruangan: "Ruang 105",      jamMulai: "10:00", jamSelesai: "11:40" },
    ],
  },
  {
    hari: "Kamis",
    data: [
      { id: "j6", mataKuliah: "Pemrograman Mobile",       ruangan: "Lab Komputer A", jamMulai: "08:00", jamSelesai: "10:30" },
      { id: "j7", mataKuliah: "Basis Data Lanjut",        ruangan: "Lab Komputer B", jamMulai: "13:00", jamSelesai: "14:40" },
    ],
  },
  {
    hari: "Jumat",
    data: [
      { id: "j8", mataKuliah: "Kecerdasan Buatan",        ruangan: "Ruang 301",      jamMulai: "09:00", jamSelesai: "11:30" },
      { id: "j9", mataKuliah: "Rekayasa Perangkat Lunak", ruangan: "Ruang 204",      jamMulai: "13:00", jamSelesai: "14:40" },
    ],
  },
];