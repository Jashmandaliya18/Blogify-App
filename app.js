require("dotenv").config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

const Blog = require("./models/blog.model.js");
const { checkForAuthetication } = require("./middlewares/auth.middleware.js");

const userRoute = require("./routes/user.routes.js");
const blogRoute = require("./routes/blog.route.js");


const app = express();
const PORT = process.env.PORT || 8000;

mongoose.connect(process.env.MONGO_URL).then((e) => console.log("MongoDB Conncted !!!"));

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthetication('token'));
app.use(express.static(path.resolve("./public")));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get("/", async (req, res) => {
    const allBlogs = await Blog.find({});
    res.render("home", {
        user: req.user,
        blogs: allBlogs
    });
})

app.use("/user", userRoute);
app.use("/blog", blogRoute);

app.listen(PORT, () => {
    console.log('Blogify app listening on port:', PORT);
});