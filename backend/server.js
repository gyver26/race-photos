const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for all origins
app.use(cors());
app.use(express.json());

// Gallery search endpoint
app.get("/api/galleries/search", async (req, res) => {
  try {
    const { text } = req.query;
    const url = `https://search.api.photohawk.com/galleries/list?text=${encodeURIComponent(
      text
    )}`;

    const response = await fetch(url, {
      headers: {
        accept: "application/json, text/plain, */*",
        "accept-language": "en-US,en;q=0.9",
        "cache-control": "no-cache",
        "user-agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
        "sec-ch-ua":
          '"Not)A;Brand";v="8", "Chromium";v="138", "Google Chrome";v="138"',
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": '"macOS"',
        "sec-fetch-dest": "empty",
        "sec-fetch-mode": "cors",
        "sec-fetch-site": "cross-site",
      },
    });

    if (!response.ok) {
      console.error(
        "PhotoHawk API error:",
        response.status,
        response.statusText
      );
      return res
        .status(response.status)
        .json({ error: `PhotoHawk API error: ${response.statusText}` });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Gallery search error:", error);
    res
      .status(500)
      .json({ error: "Failed to search galleries", details: error.message });
  }
});

// Photo search endpoint
app.post("/api/photos/search", async (req, res) => {
  try {
    const { hostname } = req.body;
    const origin = hostname ? `https://${hostname}` : "https://photohawk.com";

    const response = await fetch(
      "https://search.api.photohawk.com/galleries/search",
      {
        method: "POST",
        headers: {
          accept: "application/json, text/plain, */*",
          "accept-language": "en-US,en;q=0.9",
          "cache-control": "no-cache",
          "content-type": "application/json",
          origin: origin,
          referer: `${origin}/`,
          "user-agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
          "sec-ch-ua":
            '"Not)A;Brand";v="8", "Chromium";v="138", "Google Chrome";v="138"',
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua-platform": '"macOS"',
          "sec-fetch-dest": "empty",
          "sec-fetch-mode": "cors",
          "sec-fetch-site": "same-site",
        },
        body: JSON.stringify(req.body),
      }
    );

    if (!response.ok) {
      console.error(
        "PhotoHawk API error:",
        response.status,
        response.statusText
      );
      const errorText = await response.text();
      console.error("Error response:", errorText);
      return res
        .status(response.status)
        .json({ error: `PhotoHawk API error: ${response.statusText}` });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Photo search error:", error);
    res
      .status(500)
      .json({ error: "Failed to search photos", details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
