// /api/gamepasses.js

export default async function handler(req, res) {
  const { userid } = req.query;

  if (!userid) {
    return res.status(400).json({ error: "Missing userid" });
  }

  try {
    const apiURL = `https://games.roblox.com/v1/users/${userid}/game-passes?limit=100`;

    const response = await fetch(apiURL, {
      headers: {
        "User-Agent": "Roblox-Gamepass-Proxy"
      }
    });

    if (!response.ok) {
      return res.status(500).json({ error: "Roblox API Error", status: response.status });
    }

    const data = await response.json();
    return res.status(200).json(data);

  } catch (err) {
    return res.status(500).json({ error: "Fetch failed", details: err.message });
  }
}
