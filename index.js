const express = require("express");
const app = express();
const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("The simple CRUD server is running from port 5000...!!!");
});

app.listen(port, () => {
    console.log(`Simple CURD server is running on port ${port}`);
})