const express =require("express");
const router =express.Router({mergeParams: true});
const User =require("../models/user.js");
const Wrapasync =require("../utilis/wrapAsync.js");
const passport =require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController =require("../controllers/users.js");

router.route("/signup")
.get(userController.renderSignupForm)
.post(Wrapasync(userController.ssignup));


router.route("/login")
.get( userController.renderLoginForm)
.post(
    saveRedirectUrl,
    passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash:true 
}),
userController.login
);



router.get("/logout" , userController.logout);

module.exports =router;
