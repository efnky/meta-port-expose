const express = require("express");
const app = express();
app.get("/", (_req, res) => res.send("meta-port-expose up on " + port));
const port = process.env.PORT || 4800;
app.listen(port, () => console.log("meta-port-expose listening on " + port));
