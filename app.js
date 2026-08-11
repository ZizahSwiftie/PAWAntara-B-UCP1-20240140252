require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");

const requestLogger = require("./middleware/logger");
const pageRoutes = require("./routes/pages");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static assets
app.use(express.static(path.join(__dirname, "public")));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session (dipakai untuk login admin/kasir)
app.use(
  session({
    secret: process.env.SESSION_SECRET || "rahasia-toko-ariesta",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 2, // 2 jam
    },
  })
);

// Middleware custom: logger request
app.use(requestLogger);

// Routes
app.use("/", pageRoutes);
app.use("/api", apiRoutes);

// 404 handler untuk halaman yang tidak ditemukan
app.use((req, res) => {
  res.status(404).render("404", { title: "Halaman tidak ditemukan", user: req.session.user || null });
});

app.listen(PORT, () => {
  console.log(`Toko Sembako Ariesta jalan di http://localhost:${PORT}`);
});
