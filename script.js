// Small helpers
document.getElementById("year").textContent = new Date().getFullYear();

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openMail() {
  // opens user's mail client with a template email
  const subject = encodeURIComponent("Permintaan Demo - AI Contact Center");
  const body = encodeURIComponent(
    "Halo tim MacroMate,\n\nSaya tertarik untuk mendapatkan demo implementasi AI di contact center. Mohon hubungi saya.\n\nTerima kasih.\n"
  );
  window.location.href = `mailto:sales@example.com?subject=${subject}&body=${body}`;
}

function downloadBrief() {
  alert(
    'Fitur unduh sederhana: Anda dapat screenshot halaman atau gunakan "Print → Save as PDF" untuk membuat PDF.'
  );
}

function submitForm(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const msg = document.getElementById("message").value.trim();
  const note = document.getElementById("formNote");

  if (!name || !msg) {
    note.textContent = "Mohon isi semua field yang diberi tanda *.";
    return;
  }
  // Simulasi pengiriman (tanpa backend)
  note.textContent =
    "Pesan terkirim. Tim kami akan menghubungi Anda segera (simulasi).";
  e.target.reset();
  setTimeout(() => (note.textContent = ""), 5000);
}

// Accessibility: keyboard shortcut "c" untuk scroll ke contact (demo)
document.addEventListener("keydown", (ev) => {
  if (ev.key.toLowerCase() === "c" && !ev.metaKey && !ev.ctrlKey) {
    scrollToSection("contact");
  }
});
