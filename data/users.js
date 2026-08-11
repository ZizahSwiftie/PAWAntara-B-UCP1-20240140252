// Akun admin/kasir di-seed manual (bukan self-register), sesuai PRD Bagian 6.
// Password disimpan dalam bentuk hash (bcrypt), bukan plain text.
const bcrypt = require("bcryptjs");

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

// Hash password sekali saat server start.
const users = [
  {
    id: 1,
    username: ADMIN_USERNAME,
    passwordHash: bcrypt.hashSync(ADMIN_PASSWORD, 10),
    role: "admin",
  },
];

function findByUsername(username) {
  return users.find((u) => u.username === username);
}

function verifyPassword(user, plainPassword) {
  return bcrypt.compareSync(plainPassword, user.passwordHash);
}

module.exports = { findByUsername, verifyPassword };
