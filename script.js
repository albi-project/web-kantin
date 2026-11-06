
// ==================================
// NAVIGASI HALAMAN
// ==================================

const body = document.body;
const linkNavbar = document.querySelectorAll(".nav a");

function setActiveNav(index) {
  linkNavbar.forEach((link, i) => {
    link.classList.toggle("active", i === index);
  });
}

function pindahKeMenu() {
  body.classList.add("menu-mode");
  setActiveNav(1);

  setTimeout(() => {
    const menu = document.getElementById("punyamenu");

    if (menu) {
      menu.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, 50);
}

function kembaliKeHome() {
  body.classList.remove("menu-mode");

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

  setActiveNav(0);
}

function bukaBagian(id) {
  body.classList.add("menu-mode");

  if (id === "punyaabout") {
    setActiveNav(2);
  } else if (id === "punyamedia") {
    setActiveNav(3);
  }

  setTimeout(() => {
    const bagian = document.getElementById(id);

    if (bagian) {
      bagian.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, 50);
}


// ==================================
// SISTEM TRANSAKSI
// ==================================

let pesanan = [];

function buatpesanan(nama, harga) {
  const item = pesanan.find((p) => p.nama === nama);

  if (item) {
    item.jumlah++;
  } else {
    pesanan.push({
      nama: nama,
      harga: harga,
      jumlah: 1
    });
  }

  tampilkanPesanan();

  document.getElementById("panelTransaksi").style.display = "block";
}

function tampilkanPesanan() {
  const daftar = document.getElementById("daftarPesanan");
  let subtotal = 0;

  daftar.innerHTML = "";

  if (pesanan.length === 0) {
    daftar.innerHTML = "<p>Belum ada pesanan!</p>";
  }

  pesanan.forEach((item) => {
    const totalItem = item.harga * item.jumlah;
    subtotal += totalItem;

    daftar.innerHTML += `
      <p>
        ${item.nama} x ${item.jumlah} =
        Rp${totalItem.toLocaleString("id-ID")}
        <button onclick="kurangiPesanan('${item.nama}')">−</button>
        <button onclick="buatpesanan('${item.nama}', ${item.harga})">+</button>
      </p>
    `;
  });

  const diskon = 0;
  const total = subtotal - diskon;

  document.getElementById("subTotal").textContent =
    "Rp" + subtotal.toLocaleString("id-ID");

  document.getElementById("diskon").textContent =
    "Rp" + diskon.toLocaleString("id-ID");

  document.getElementById("total").textContent =
    "Rp" + total.toLocaleString("id-ID");
}

function kurangiPesanan(nama) {
  const item = pesanan.find((p) => p.nama === nama);

  if (item) {
    item.jumlah--;

    if (item.jumlah <= 0) {
      pesanan = pesanan.filter((p) => p.nama !== nama);
    }
  }

  tampilkanPesanan();
}

function tutupPanel() {
  document.getElementById("panelTransaksi").style.display = "none";
}

function sukses() {
  if (pesanan.length === 0) {
    alert("Belum ada pesanan!");
    return;
  }

  alert("Pesanan mu berhasil dibuat!");
}


// ==================================
// NAVBAR AKTIF SAAT SCROLL
// ==================================

function updateNavbar() {

  // Jika berada di Home
  if (!body.classList.contains("menu-mode")) {
    setActiveNav(0);
    return;
  }

  const bagianHalaman = [
    { id: "punyamenu", index: 1 },
    { id: "punyaabout", index: 2 },
    { id: "punyamedia", index: 3 }
  ];

  let bagianAktif = 1;

  bagianHalaman.forEach((bagian) => {
    const element = document.getElementById(bagian.id);

    if (element && element.getBoundingClientRect().top <= 150) {
      bagianAktif = bagian.index;
    }
  });

  setActiveNav(bagianAktif);
}

window.addEventListener("scroll", updateNavbar);
window.addEventListener("load", () => {
  setActiveNav(0);
});
