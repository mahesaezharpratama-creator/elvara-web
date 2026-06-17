import express from "express";
import serverless from "serverless-http";

const app = express();

// Daftarkan route API Anda di sini (sama seperti di server.ts Anda)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server berjalan di Netlify Functions!" });
});

// Anda bisa mengimpor handler route dari file lain atau memindahkannya ke sini

// Ekspor aplikasi Express agar dibungkus oleh serverless-http
export const handler = serverless(app);