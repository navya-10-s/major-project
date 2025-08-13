const express = require("express");
const router = express.Router();
const User = require("../models/user.js")
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { isloggedIn, saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");

router.route("/signup")
.get( userController.renderSignupForm)
.post( wrapAsync(userController.signup)
);

router.route("/login")
.get(userController.renderLoginForm)
.post(
    saveRedirectUrl, // middleware to save redirect URL
    passport.authenticate("local", { // using local strategy for authentication
       failureRedirect: "/login", // redirecting to login page if authentication fails
        failureFlash: true, // flash message on failure
    }),
    userController.login // on successful login, call the login controller
);

router.get("/logout", userController.logout);

module.exports = router;