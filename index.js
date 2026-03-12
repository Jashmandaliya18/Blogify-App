const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const userRoute = require("./routes/user.routes.js");

const app = express();
const PORT = 8000;

mongoose.connect("mongodb://localhost:27017/blogify").then((e) => console.log("MongoDB Conncted !!!"));

app.use(userRoute);
app.use(express.urlencoded({ extended: false }));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get("/", (req, res) => {
    res.render("home");
})

app.use("/user", userRoute);

app.listen(PORT, () => {
    console.log('Example app listening on port ', PORT);
});