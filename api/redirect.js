
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  return res.redirect(
    302,
    "https://t.me/darknetleakss_bot"
  );
}
