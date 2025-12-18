const express =require("express");
const router =express.Router({mergeParams: true});
const wrapAsync = require("../utilis/wrapAsync.js"); // Ensure this path is correct
const {validateReview ,isLoggedIn, isReviewAuthor} =require("../middleware.js");

const reviewController =require("../controllers/reviews.js");
//Reviews
//post Route
router.post("/" ,isLoggedIn ,validateReview, wrapAsync(reviewController.createReview));

//delete review route
//$pull :mongo method
router.delete("/:reviewId" ,isLoggedIn ,isReviewAuthor,
    wrapAsync(reviewController.destroyReview));

module.exports= router;
