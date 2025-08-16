import QRCode from "qrcode";
import fs from "fs";

const limit = 50;
const url = "https://jiajiale.ai/";
const qrUrl = `https://qr-limit.vercel.app/api/redirect?limit=${limit}&url=${encodeURIComponent(url)}`;

QRCode.toFile("qrcode.png", qrUrl, { width: 300 }, function (err) {
  if (err) throw err;
  console.log("二维码已生成: qrcode.png");
});