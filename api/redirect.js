export default function handler(req, res) {
  let { limit, url } = req.query;
  limit = parseInt(limit || "100");
  url = url || "https://jiajiale.ai/";
  const expiredUrl = "/expired.html";

  if (!global.redirectCounts) {
    global.redirectCounts = {};
  }
  const key = url + "_" + limit;
  global.redirectCounts[key] = (global.redirectCounts[key] || 0) + 1;

  if (global.redirectCounts[key] > limit) {
    res.writeHead(302, { Location: expiredUrl });
    res.end();
  } else {
    res.writeHead(302, { Location: url });
    res.end();
  }
}