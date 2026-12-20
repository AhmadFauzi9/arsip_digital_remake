// Fixture presentasi dari SI-MATSAMA; tidak berasal dari database.
export const DASHBOARD_DEMO_STATS = Object.freeze({
  source: "demo", total_siswa: 169, total_guru: 24, total_kelas: 6,
  tahun_ajaran_aktif: "2026/2027", total_tahun_ajaran: 4, year_context: "READY",
  trend_upload_7hari: [],
});

export const BERKAS_DEMO_DATA = {
  source: "demo",
  categories: [
    { label: "Lengkap", count: 120, color: "#078956" },
    { label: "Kurang Ijazah", count: 17, color: "#0087c9" },
    { label: "Kurang Transkrip Nilai", count: 9, color: "#6545b2" },
    { label: "Kurang KK", count: 8, color: "#d99b1c" },
    { label: "Belum Lengkap", count: 15, color: "#f04464" },
  ],
};


export const RAPORT_DEMO_DATA = {
  source: "demo",
  rows: [
    { semester: 1, sts: 70, sas: 70, color: "#078956", darkColor: "#075443" },
    { semester: 2, sts: 89, sas: 80, color: "#0087c9", darkColor: "#006698" },
    { semester: 3, sts: 100, sas: 100, color: "#d99b1c", darkColor: "#9c7014" },
    { semester: 4, sts: 100, sas: 100, color: "#f04464", darkColor: "#ad2944" },
    { semester: 5, sts: 50, sas: 50, color: "#6545b2", darkColor: "#463079" },
    { semester: 6, sts: null, sas: 50, color: "#6545b2", darkColor: "#463079" },
  ],
};


export const IJAZAH_COLLECTION_DEMO_DATA = {
  source: "demo",
  axisMax: 200,
  categories: [
    { label: "Ada Tanggungan", count: 18, color: "#f04464" },
    { label: "Belum Diambil", count: 58, color: "#f79024" },
    { label: "Sudah Diambil", count: 158, color: "#078956" },
  ],
};
