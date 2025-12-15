const fs = require("fs");
const data = fs.readFileSync("roots.json", "utf-8");
const roots = JSON.parse(data);
const x = Number(Buffer.from(roots.x, "base64").toString("utf-8"));
const y = Number(Buffer.from(roots.y, "base64").toString("utf-8"));
const c = x * y;
console.log("Decoded root x:", x);
console.log("Decoded root y:", y);
console.log("Constant c of the polynomial:", c);
