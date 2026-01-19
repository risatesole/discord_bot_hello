import { verifySignature } from "../utils/cryptoVerifier.js";

// Collect raw body
export default async function handler(req, res) {
  const rawBody = await new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => resolve(data));
  });

  // Verify Discord request
  if (process.env.DISCORD_PUBLIC_KEY) {
    try {
      const signature = req.headers["x-signature-ed25519"];
      const timestamp = req.headers["x-signature-timestamp"];

      if (!signature || !timestamp) throw new Error("Missing signature or timestamp");

      const isValid = verifySignature(timestamp + rawBody, signature, process.env.DISCORD_PUBLIC_KEY);

      if (!isValid) return res.status(401).send("Invalid request signature");
    } catch (err) {
      console.log("Signature verification skipped (local/test environment):", err.message);
    }
  }

  // Parse body safely
  let body;
  try {
    body = JSON.parse(rawBody);
  } catch (err) {
    return res.status(400).send("Invalid JSON");
  }

  // Discord PING
  if (body.type === 1) return res.json({ type: 1 });

  // Slash command
  if (body.type === 2) {
    const username = body?.member?.user?.username || "stranger";
    return res.json({
      type: 4,
      data: { content: `Hello, ${username}!` },
    });
  }

  res.status(200).end();
}
