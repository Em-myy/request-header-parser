const express = require("express");
const cors = require("cors");

const app = express();

absoluteHtmlPath = __dirname + "/views/index.html";
absoluteStylePath = __dirname + "/public";

app.use(cors({ optionsSuccessStatus: 200 }));
app.use("/public", express.static(absoluteStylePath));

app.get("/", (req, res) => {
  res.sendFile(absoluteHtmlPath);
});

app.get("/api/whoami", (req, res) => {
  const ipDetails = req.socket.remoteAddress;
  const languageDetails = req.headers["accept-language"] || "Unknown";
  const softwareDetails = req.headers["user-agent"] || "Unknown";

  res.json({
    ipaddress: ipDetails,
    language: languageDetails,
    software: softwareDetails,
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
