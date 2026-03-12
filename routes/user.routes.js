const express = require("express");
const router = express.Router();
const User = require("../models/user.models.js");

// const router = Router();

router.get("/signin", (req, res) => {
    return res.render("signin");
})

router.get("/signup", (req, res) => {
    return res.render("signup");
})

//signin
router.post("/signin", async (req, res) => {
    const { email, password } = req.body;

    const isMatched = await User.matchPassword( email, password );
    
    return res.redirect("/");
})

//signup
router.post("/signup", async (req, res) => {
    const { fullName, email, password, } = req.body;

    await User.create({
        fullName,
        email,
        password
    });
    return res.redirect("/");
})


module.exports = router;