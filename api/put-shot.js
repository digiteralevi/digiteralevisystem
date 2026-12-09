const { put } = require("@vercel/blob");
const OK = /^(resort|restaurant|realty|school|cafe|salon|car|event|book|pos)-(d|m)\.jpg$/;
module.exports = async (req, res) => {
  if (req.method !== "POST" || req.headers["x-k"] !== "94d06e64bec5a6c941dfcfe49d2fe327") return res.status(403).end();
  const name = String(req.query.n || "");
  if (!OK.test(name)) return res.status(400).end();
  const chunks = []; for await (const c of req) chunks.push(c);
  const b = await put("work/" + name, Buffer.concat(chunks), { access: "public", contentType: "image/jpeg", addRandomSuffix: false, allowOverwrite: true });
  res.status(200).json({ url: b.url });
};
module.exports.config = { api: { bodyParser: false } };
