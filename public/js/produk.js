// Halaman Produk sudah di-render server (EJS) saat load pertama, tapi filter
// selanjutnya memakai Fetch API ke GET /api/products supaya DOM ter-update
// tanpa reload halaman penuh (FR-16).
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".filter-bar");
  const grid = document.getElementById("productGrid");
  if (!form || !grid) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const search = form.querySelector("#search").value.trim();
    const kategori = form.querySelector("#kategori").value;

    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (kategori) params.set("kategori", kategori);

    try {
      const res = await fetch(`/api/products?${params.toString()}`);
      const result = await res.json();

      if (result.status !== "success") {
        grid.innerHTML = `<p class="empty-state">Gagal memuat produk. Coba lagi.</p>`;
        return;
      }

      renderGrid(result.data);
      // Update URL supaya bisa di-share/refresh tanpa kehilangan filter
      const newUrl = params.toString() ? `/produk?${params.toString()}` : "/produk";
      window.history.pushState({}, "", newUrl);
    } catch (err) {
      console.error("Gagal fetch produk:", err);
      grid.innerHTML = `<p class="empty-state">Terjadi kesalahan jaringan.</p>`;
    }
  });

  function renderGrid(products) {
    if (!products.length) {
      grid.innerHTML = `<p class="empty-state">Tidak ada produk yang cocok dengan filter ini.</p>`;
      return;
    }

    grid.innerHTML = products
      .map(
        (p) => `
        <article class="product-card">
          <div class="tag-notch"></div>
          <span class="product-category">${escapeHtml(p.category)}</span>
          <h3>${escapeHtml(p.name)}</h3>
          <p class="product-desc">${escapeHtml(p.description || "")}</p>
          <div class="product-meta">
            <span class="product-price">Rp${Number(p.price).toLocaleString("id-ID")}</span>
            <span class="product-stock">Stok: ${p.stock} ${escapeHtml(p.unit || "")}</span>
          </div>
          <a href="/produk/${p.id}" class="btn btn-outline btn-block">Lihat Detail</a>
        </article>`
      )
      .join("");
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
});
