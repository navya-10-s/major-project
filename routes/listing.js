const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isloggedIn, isOwner, validateListing } = require("../middleware.js");
const listingsController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

//combining all the routes for listings with the same path
//this will help in organizing the routes better and avoid repetition
router
.route("/")
.get( wrapAsync(listingsController.index))
.post( 
    isloggedIn, 
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingsController.createListing)
);


// New route
router.get("/new", isloggedIn, listingsController.renderNewForm)

router.route("/:id")
.get( wrapAsync(listingsController.showListing))
.put(
    isloggedIn, 
    isOwner, 
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingsController.updateListing))
.delete(
    isloggedIn,
     isOwner, 
    wrapAsync(listingsController.destroyListing)
);

// Edit route
router.get("/:id/edit", isloggedIn, isOwner, 
    wrapAsync(listingsController.editListing)
);

module.exports = router;