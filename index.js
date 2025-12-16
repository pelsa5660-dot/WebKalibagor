const layananData = {
  surat: {
    title: "🧾 Administrasi Surat",
    desc: `
      <ul>
        <li>Surat Pengantar RT/RW</li>
        <li>Surat Domisili</li>
        <li>Surat Keterangan Usaha</li>
      </ul>
      <b>Persyaratan umum:</b> KTP, KK, pengantar RT/RW.
    `
  },
  publik: {
    title: "🏛️ Pelayanan Publik",
    desc: `
      <ul>
        <li>Jam layanan: Senin–Jumat (08.00–16.00)</li>
        <li>Informasi SOP pelayanan</li>
        <li>Konsultasi administrasi</li>
      </ul>
    `
  },
  pengumuman: {
    title: "📢 Pengumuman",
    desc: `
      <ul>
        <li>Agenda kegiatan kecamatan</li>
        <li>Libur layanan</li>
        <li>Pemberitahuan resmi</li>
      </ul>
    `
  },
  wilayah: {
    title: "📍 Info Wilayah",
    desc: `
      <ul>
        <li>Daftar desa</li>
        <li>Peta wilayah</li>
        <li>Fasilitas umum</li>
      </ul>
    `
  }
};

function showLayanan(key){
  const d = layananData[key];
  document.getElementById("layanan-title").innerHTML = d.title;
  document.getElementById("layanan-desc").innerHTML = d.desc;
  document.getElementById("layanan-detail").scrollIntoView({ behavior: "smooth" });
}
