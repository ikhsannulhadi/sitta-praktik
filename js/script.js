/* ====login====== */
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = dataPengguna.find(
    (u) => u.email === email && u.password === password,
  );

  if (user) {
    localStorage.setItem("userLogin", JSON.stringify(user));
    window.location.href = "dashboard.html";
  } else {
    alert("Email/password yang kamu masukkan salah");
  }
}

/* =====logout===== */
function logout() {
  localStorage.removeItem("userLogin");
  window.location.href = "index.html";
}

/* =====greeting===== */
function greeting() {
  const now = new Date().getHours();
  let text = "";

  if (now < 12) text = "Selamat Pagi";
  else if (now < 18) text = "Selamat Siang";
  else text = "Selamat Malam";

  document.getElementById("greeting").innerText = text;
}

/* =====track===== */
function cariTracking() {
  const nomor = document.getElementById("noDO").value;
  const data = dataTracking[nomor];

  const hasil = document.getElementById("hasilTracking");

  if (!data) {
    hasil.innerHTML = "<p>Tidak ditemukan</p>";
    return;
  }

  let perjalananHTML = data.perjalanan
    .map((p) => `<li>${p.waktu} - ${p.keterangan}</li>`)
    .join("");

  hasil.innerHTML = `
    <h3>Nama Mahasiswa: ${data.nama}</h3>
    <p>Status Pengiriman: ${data.status}</p>
    <p>Detail Ekspedisi: ${data.ekspedisi}</p>
    <p>Tanggal Kirim: ${data.tanggalKirim}</p>
    <p>Jenis Paket: ${data.paket}</p>
    <p>Total Pembayaran: ${data.total}</p>
  `;
}

/* =====stok===== */
function loadStok() {
  const table = document.getElementById("tableStok");
  table.innerHTML = "";

  dataBahanAjar.forEach((item) => {
    table.innerHTML += `
      <tr>
        <td>${item.kodeBarang}</td>
        <td>${item.namaBarang}</td>
        <td>${item.stok}</td>
        <td><img src="${item.cover}" width="60"/></td>
      </tr>
    `;
  });
}

function tambahStok() {
  const kode = document.getElementById("kode").value;
  const nama = document.getElementById("nama").value;
  const stok = document.getElementById("stok").value;

  if (!kode || !nama || !stok) {
    alert("Data belum lengkap");
    return;
  }

  const dataBaru = {
    kodeBarang: kode,
    namaBarang: nama,
    stok: stok,
    cover: "assets/default.jpg",
  };

  dataBahanAjar.push(dataBaru);

  loadStok();
}

/* =====menulaporan===== */
function menuLaporan() {
  const pilihan = prompt(
    "Pilih Menu:\n1. Monitoring Progress DO Bahan Ajar\n2. Rekap Bahan Ajar",
  );

  if (pilihan === "1" || pilihan === "2") {
    alert("Maaf Fitur ini Belum Tersedia");
  }
}
