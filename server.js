const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send", async (req, res) => {
  const { message, target } = req.body;

  if (!message || !target) {
    return res.json({ success: false });
  }

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": "Bearer YOUR_API_KEY",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "SayIt <onboarding@resend.dev>",
        to: target,
        subject: "Anonymous message",
        html: `<p>${message}</p>`
      })
    });

    res.json({ success: true });
  } catch (err) {
    res.json({ success: false });
  }
});

app.listen(3000, () => console.log("running"));
