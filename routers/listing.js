const express =require("express");
const router =express.Router();
const wrapAsync = require("../utilis/wrapAsync.js"); // Ensure this path is correct
const Listing = require("../models/listing.js");
const {isLoggedIn , isOwner ,validateListing} =require("../middleware.js");
const multer =require('multer');
const upload = multer({ dest: 'uploads/' });
// all router functionality
const listingController =require("../controllers/listings.js");

// index ,create
router.route("/")
.get( wrapAsync(listingController.index))
// .post( 
//     isLoggedIn,
//     validateListing,
//      wrapAsync(listingController.createListing));

.post(upload.single('listing[image]'),(req,res)=> {
  res.send(req.file);
});

// New route (must be before show route, otherwise "new" will be treated as an ID)
router.get("/new",isLoggedIn, listingController.renderNewForm);

//show,delete update
// Show, Update
router.route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete( isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));


// Edit route
router.get("/:id/edit", isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));

module.exports= router;