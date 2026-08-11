// Hamburger menu — murni vanilla JS (addEventListener + toggle class),
// bukan cuma disembunyikan lewat CSS.
document.addEventListener("DOMContentLoaded", () => {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mainNav = document.getElementById("mainNav");

  if (hamburgerBtn && mainNav) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      hamburgerBtn.classList.toggle("open", isOpen);
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Tombol logout di navbar (muncul kalau sudah login)
  const navLogoutBtn = document.getElementById("navLogoutBtn");
  if (navLogoutBtn) {
    navLogoutBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      try {
        const res = await fetch("/api/logout", { method: "POST" });
        const result = await res.json();
        if (result.status === "success") {
          window.location.href = "/login";
        }
      } catch (err) {
        console.error("Gagal logout:", err);
        window.location.href = "/login";
      }
    });
  }
});
