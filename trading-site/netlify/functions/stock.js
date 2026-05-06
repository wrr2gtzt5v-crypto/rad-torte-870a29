exports.handler = async function(event) {
  const { symbol, endpoint } = event.queryStringParameters || {};
  const API_KEY = process.env.FINNHUB_KEY;

  if (!symbol || !API_KEY) {
    return { statusCode: 400, body: JSON.stringify({ error: "חסר סימבול או API key" }) };
  }

  const base = "https://finnhub.io/api/v1";
  const headers = { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" };

  try {
    const now = Math.floor(Date.now()/1000);
    const week = new Date(Date.now()-7*86400000).toISOString().split("T")[0];
    const today = new Date().toISOString().split("T")[0];

    const urls = {
      quote:   `${base}/quote?symbol=${symbol}&token=${API_KEY}`,
      candle:  `${base}/stock/candle?symbol=${symbol}&resolution=D&from=${now-90*86400}&to=${now}&token=${API_KEY}`,
      profile: `${base}/stock/profile2?symbol=${symbol}&token=${API_KEY}`,
      news:    `${base}/company-news?symbol=${symbol}&from=${week}&to=${today}&token=${API_KEY}`,
    };

    const url = urls[endpoint];
    if (!url) return { statusCode: 400, body: JSON.stringify({ error: "endpoint לא תקין" }) };

    const res = await fetch(url);
    const data = await res.json();
    return { statusCode: 200, headers, body: JSON.stringify(data) };
  } catch (e) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: e.message }) };
  }
};
