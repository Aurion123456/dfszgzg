
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Aurion Website</title>
  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: #080b14;
      color: white;
      min-height: 100vh;
    }

    header {
      padding: 22px 8%;
      background: #101525;
      border-bottom: 1px solid #202a40;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 15px;
    }

    header h2 {
      margin: 0;
      color: #43bfff;
    }

    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
    }

    nav a {
      color: #cbd5e1;
      text-decoration: none;
      font-size: 14px;
    }

    nav a:hover {
      color: #43bfff;
    }

    main {
      max-width: 1000px;
      margin: 100px auto;
      padding: 20px;
      text-align: center;
    }

    h1 {
      font-size: clamp(35px, 7vw, 65px);
      margin-bottom: 15px;
    }

    h1 span {
      color: #43bfff;
    }

    p {
      color: #94a3b8;
      line-height: 1.7;
    }

    .buttons {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 15px;
      margin-top: 30px;
    }

    .button {
      display: inline-block;
      padding: 14px 25px;
      border-radius: 9px;
      background: #159ee8;
      color: white;
      text-decoration: none;
      font-weight: bold;
    }

    .button.secondary {
      background: #192338;
      border: 1px solid #34445f;
    }

    .button:hover {
      opacity: .8;
    }

    section {
      margin-top: 55px;
      padding: 25px;
      background: #101525;
      border: 1px solid #202a40;
      border-radius: 14px;
      text-align: left;
    }

    section h2 {
      color: #43bfff;
    }

    footer {
      text-align: center;
      padding: 30px;
      color: #64748b;
      border-top: 1px solid #202a40;
      margin-top: 100px;
    }
  </style>
</head>
<body>

<header>
  <h2>Aurion</h2>

  <nav>
    <a href="/">🏠 Home</a>
    <a href="#download">📥 Download</a>
    <a href="#status">🚦 Status</a>
    <a href="#news">🤔 What's New</a>
    <a href="#discord">💬 Discord Server</a>
  </nav>
</header>

<main>
  <h1>Welcome to <span>Aurion</span> Website</h1>
  <p>Where do you want to go?</p>

  <div class="buttons">
    <a class="button" href="#download">Download</a>
    <a class="button secondary" href="#discord">Join Discord</a>
  </div>

  <section id="download">
    <h2>📥 Download</h2>
    <p>Download links will be available here.</p>
  </section>

  <section id="status">
    <h2>🚦 Status</h2>
    <p>Aurion website is online.</p>
    <p id="online">Checking status...</p>
  </section>

  <section id="news">
    <h2>🤔 What's New</h2>
    <p>Welcome to the Aurion website.</p>
  </section>

  <section id="discord">
    <h2>💬 Discord Server</h2>
    <p>Join our community.</p>
    <a class="button secondary" href="https://discord.com/" target="_blank" rel="noopener noreferrer">
      Join Discord
    </a>
  </section>
</main>

<footer>
  © 2026 Aurion. All rights reserved.
</footer>

<script>
  document.getElementById("online").textContent =
    "Website status: Online";
</script>

</body>
</html>`;

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }

    if (url.pathname === "/site-data.json") {
      return Response.json({
        status: {
          website: "online"
        },
        news: "Welcome to Aurion",
        downloadUrl: null
      });
    }

    return new Response("Not found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8"
      }
    });
  }
};
