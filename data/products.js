// Data produk disimpan in-memory (array of object).
// Sumber data ini dipakai bersama oleh route halaman (EJS) dan REST API,
// sehingga GET dan endpoint mutasi (POST/PUT/DELETE) selalu sinkron.

let products = [
  {
    id: 1,
    name: "Beras Pandan Wangi 5kg",
    category: "sembako",
    price: 65000,
    stock: 20,
    unit: "karung",
    description: "Beras pulen aroma pandan, cocok untuk konsumsi harian keluarga.",
  },
  {
    id: 2,
    name: "Minyak Goreng Kemasan 2L",
    category: "sembako",
    price: 34000,
    stock: 15,
    unit: "botol",
    description: "Minyak goreng kemasan jernih, rendah kolesterol.",
  },
  {
    id: 3,
    name: "Gula Pasir Premium 1kg",
    category: "sembako",
    price: 16000,
    stock: 30,
    unit: "kg",
    description: "Gula pasir putih bersih, butiran halus.",
  },
  {
    id: 4,
    name: "Telur Ayam Negeri 1kg",
    category: "segar",
    price: 28000,
    stock: 25,
    unit: "kg",
    description: "Telur ayam negeri segar, dipilih langsung dari peternak mitra.",
  },
  {
    id: 5,
    name: "Tepung Terigu Segitiga 1kg",
    category: "bahan-dapur",
    price: 13500,
    stock: 18,
    unit: "kg",
    description: "Tepung terigu serbaguna untuk gorengan, kue, dan roti.",
  },
  {
    id: 6,
    name: "Kecap Manis Botol 600ml",
    category: "bumbu",
    price: 21000,
    stock: 12,
    unit: "botol",
    description: "Kecap manis kental, cocok untuk masakan sehari-hari.",
  },
  {
    id: 7,
    name: "Sabun Cuci Piring 800ml",
    category: "rumah-tangga",
    price: 18500,
    stock: 22,
    unit: "botol",
    description: "Sabun cuci piring wangi jeruk nipis, ampuh mengangkat lemak.",
  },
  {
    id: 8,
    name: "Mie Instan Goreng (1 dus isi 40)",
    category: "sembako",
    price: 120000,
    stock: 10,
    unit: "dus",
    description: "Mie instan rasa goreng, satu dus isi 40 bungkus.",
  },
];

let nextId = products.length + 1;

function getAll() {
  return products;
}

function getById(id) {
  return products.find((p) => p.id === Number(id));
}

function filterProducts({ kategori, search }) {
  let result = products;
  if (kategori) {
    result = result.filter(
      (p) => p.category.toLowerCase() === String(kategori).toLowerCase()
    );
  }
  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(q));
  }
  return result;
}

function create(data) {
  const newProduct = {
    id: nextId++,
    name: data.name,
    category: data.category || "lainnya",
    price: Number(data.price) || 0,
    stock: Number(data.stock) || 0,
    unit: data.unit || "pcs",
    description: data.description || "",
  };
  products.push(newProduct);
  return newProduct;
}

function update(id, data) {
  const product = getById(id);
  if (!product) return null;
  if (data.name !== undefined) product.name = data.name;
  if (data.category !== undefined) product.category = data.category;
  if (data.price !== undefined) product.price = Number(data.price);
  if (data.stock !== undefined) product.stock = Number(data.stock);
  if (data.unit !== undefined) product.unit = data.unit;
  if (data.description !== undefined) product.description = data.description;
  return product;
}

function remove(id) {
  const index = products.findIndex((p) => p.id === Number(id));
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
}

function getCategories() {
  return [...new Set(products.map((p) => p.category))];
}

module.exports = {
  getAll,
  getById,
  filterProducts,
  create,
  update,
  remove,
  getCategories,
};
