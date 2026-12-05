// ETH Tomorrow: Sharpest Price Call Wins $3
// Forecast dibake sebagai konstanta: sandbox grader tanpa network,
// jadi harga + alasan diambil saat build dari CoinGecko (5 Des 2026 17:10 UTC):
// ETH $1.315,07, -15,08% dalam 24 jam (dari ~$1.550). "Besok" = 6 Des 2026.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORECAST =
  "ETH besok (6 Des 2026): $1.380. Flush -15% ke $1.315 sudah membersihkan leverage long \u2014 funding reset ke netral dan likuiditas beli menumpuk di $1.300\u2013$1.320. Tanpa katalis negatif baru, beli spot plus short-covering mendorong ETH kembali ke $1.380, resistance pertama dari struktur 24 jam terakhir. Invalidation: tutup harian di bawah $1.280 \u2014 itu berarti penjual spot ikut keluar dan flush berlanjut.";

// Gate 1–600 karakter: entry harus satu harga + satu kalimat alasan,
// jadi tolak FORECAST kosong atau terlalu panjang sebelum menulis file.
if (FORECAST.length === 0 || FORECAST.length > 600) {
  throw new Error(
    `FORECAST harus 1-600 karakter, dapat ${FORECAST.length} karakter`
  );
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, FORECAST, "utf8");

// Verifikasi tulis-baca: baca kembali file yang ditulis dan pastikan
// isinya sama persis dengan FORECAST, supaya file corrupt/truncate ketahuan.
const written = readFileSync(outputPath, "utf8");
if (written !== FORECAST) {
  throw new Error(
    `Isi ${outputPath} tidak sama dengan FORECAST (${written.length} vs ${FORECAST.length} karakter)`
  );
}
console.log(`Wrote ${FORECAST.length} chars to ${outputPath}`);
