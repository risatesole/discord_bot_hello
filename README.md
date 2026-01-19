# Discord Hello Bot (Vercel Serverless)

A small Discord bot that replies to slash commands with `Hello, <username>!`.
Built with **Vercel serverless functions** and **TweetNaCl** for verifying Discord requests.

---

## **1. Requirements**

* Node.js 20+
* Vercel CLI (`npm i -g vercel`)
* Discord Bot Token and Public Key
* A Discord server to install the bot

---

## **2. Project Structure**

```
backend/
├─ api/
│  └─ discord.js       # Vercel serverless function handling interactions
├─ utils/
│  ├─ cryptoVerifier.js  # Signature verification wrapper
│  └─ utils.js           # hexToUint8Array helper
├─ package.json
├─ .env                  # Discord public key
```

---

## **3. Setup**

1. Clone the repo or copy files.
2. Install dependencies:

```bash
npm install
```

3. Create `.env` in the `backend/` folder:

```
DISCORD_PUBLIC_KEY=your_discord_public_key_here
```

4. Make sure your bot is **added to a server** with the right permissions:
   Use the URL generated from Discord Developer Portal:

```
https://discord.com/oauth2/authorize?client_id=YOUR_APP_ID&permissions=2048&scope=bot+applications.commands
```

---

## **4. Deploy Locally (for testing)**

Start Vercel dev server:

```bash
vercel dev
```

Send a test request:

```bash
curl -X POST http://localhost:3000/api/discord \
-H "Content-Type: application/json" \
-d '{
  "type": 2,
  "member": { "user": { "username": "Henry" } }
}'
```

Expected response:

```json
{
  "type": 4,
  "data": { "content": "Hello, Henry!" }
}
```

---

## **5. Deploy to Vercel**

1. Log in to Vercel:

```bash
vercel login
```

2. Deploy:

```bash
vercel --prod
```

3. Copy your deployed URL (e.g., `https://your-app.vercel.app/api/discord`)

---

## **6. Connect Bot Interactions Endpoint**

1. Go to Discord Developer Portal → your app → **Interactions Endpoint URL**.
2. Paste your deployed URL:

```
https://your-app.vercel.app/api/discord
```

3. Save changes. Discord will automatically **verify your endpoint** with a PING request.

---

## **7. Add Slash Command**

You can register a slash command (for testing, using your server ID):

```bash
curl -X POST "https://discord.com/api/v10/applications/YOUR_APP_ID/guilds/YOUR_GUILD_ID/commands" \
-H "Authorization: Bot YOUR_BOT_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "name": "hello",
  "type": 1,
  "description": "Say hello!"
}'
```

* Once registered, type `/hello` in your server and the bot should respond.

---

## **8. Notes**

* Signature verification is **skipped locally** if no `DISCORD_PUBLIC_KEY` is provided.
* `hexToUint8Array` is modular, so you can swap out the crypto library easily.

