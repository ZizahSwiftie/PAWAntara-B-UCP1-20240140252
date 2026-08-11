document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("productForm");
  const formTitle = document.getElementById("formTitle");
  const formError = document.getElementById("formError");
  const submitBtn = document.getElementById("submitBtn");
  const cancelEditBtn = document.getElementById("cancelEditBtn");
  const tableBody = document.getElementById("productTableBody");
  const productCount = document.getElementById("productCount");

  const fields = {
    id: document.getElementById("productId"),
    name: document.getElementById("name"),
    category: document.getElementById("category"),
    price: document.getElementById("price"),
    stock: document.getElementById("stock"),
    unit: document.getElementById("unit"),
    description: document.getElementById("description"),
  };

  loadProducts();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    formError.hidden = true;

    // Validasi input dasar: cegah submit kosong
    if (!fields.name.value.trim() || !fields.category.value.trim()) {
      return showError("Nama dan kategori produk wajib diisi.");
    }
    if (fields.price.value === "" || Number(fields.price.value) < 0) {
      return showError("Harga wajib diisi dengan angka >= 0.");
    }
    if (fields.stock.value === "" || Number(fields.stock.value) < 0) {
      return showError("Stok wajib diisi dengan angka >= 0.");
    }

    const payload = {
      name: fields.name.value.trim(),
      category: fields.category.value.trim(),
      price: Number(fields.price.value),
      stock: Number(fields.stock.value),
      unit: fields.unit.value.trim(),
      description: fields.description.value.trim(),
    };

    const editingId = fields.id.value;
    const isEdit = Boolean(editingId);

    try {
      const res = await fetch(isEdit ? `/api/products/${editingId}` : "/api/products", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (result.status !== "success") {
        return showError(result.message || "Gagal menyimpan produk.");
      }

      resetForm();
      loadProducts();
    } catch (err) {
      console.error("Gagal simpan produk:", err);
      showError("Terjadi kesalahan jaringan.");
    }
  });

  cancelEditBtn.addEventListener("click", resetForm);

  async function loadProducts() {
    try {
      const res = await fetch("/api/products");
      const result = await res.json();
      renderTable(result.data || []);
    } catch (err) {
      console.error("Gagal memuat produk:", err);
      tableBody.innerHTML = `<tr><td colspan="5">Gagal memuat data produk.</td></tr>`;
    }
  }

  function renderTable(products) {
    productCount.textContent = products.length;

    if (!products.length) {
      tableBody.innerHTML = `<tr><td colspan="5">Belum ada produk.</td></tr>`;
      return;
    }

    tableBody.innerHTML = products
      .map(
        (p) => `
        <tr>
          <td>${escapeHtml(p.name)}</td>
          <td>${escapeHtml(p.category)}</td>
          <td>Rp${Number(p.price).toLocaleString("id-ID")}</td>
          <td>${p.stock} ${escapeHtml(p.unit || "")}</td>
          <td>
            <div class="table-actions">
              <button type="button" class="btn-edit" data-id="${p.id}">Edit</button>
              <button type="button" class="btn-delete" data-id="${p.id}">Hapus</button>
            </div>
          </td>
        </tr>`
      )
      .join("");

    tableBody.querySelectorAll(".btn-edit").forEach((btn) => {
      btn.addEventListener("click", () => startEdit(btn.dataset.id, products));
    });
    tableBody.querySelectorAll(".btn-delete").forEach((btn) => {
      btn.addEventListener("click", () => deleteProduct(btn.dataset.id));
    });
  }

  function startEdit(id, products) {
    const product = products.find((p) => String(p.id) === String(id));
    if (!product) return;

    fields.id.value = product.id;
    fields.name.value = product.name;
    fields.category.value = product.category;
    fields.price.value = product.price;
    fields.stock.value = product.stock;
    fields.unit.value = product.unit || "";
    fields.description.value = product.description || "";

    formTitle.textContent = `Edit Produk #${product.id}`;
    submitBtn.textContent = "Update Produk";
    cancelEditBtn.hidden = false;
    formError.hidden = true;
    fields.name.focus();
  }

  async function deleteProduct(id) {
    if (!window.confirm("Yakin ingin menghapus produk ini?")) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      const result = await res.json();

      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (result.status !== "success") {
        alert(result.message || "Gagal menghapus produk.");
        return;
      }
      loadProducts();
    } catch (err) {
      console.error("Gagal hapus produk:", err);
      alert("Terjadi kesalahan jaringan.");
    }
  }

  function resetForm() {
    form.reset();
    fields.id.value = "";
    formTitle.textContent = "Tambah Produk";
    submitBtn.textContent = "Simpan Produk";
    cancelEditBtn.hidden = true;
    formError.hidden = true;
  }

  function showError(msg) {
    formError.textContent = msg;
    formError.hidden = false;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
});
