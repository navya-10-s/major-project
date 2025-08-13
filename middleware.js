const Listing = require("./models/listing");
const Review = require("./models/reviews");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");

module.exports.isloggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) { //isaAuthenticated is a passport method, used for checking if user is logged in
        req.session.redirectUrl = req.originalUrl; //storing the original URL in session, so that user can be redirected back after login
        req.flash("error", "You must be logged in to create a listing!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl; //make the redirect URL available in locals
    }
    next();
};

module.exports.isOwner = async (req, res, next) => {
   let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing.owner._id.equals(res.locals.currentUser._id)) { 
        req.flash("error", "You are not the owner of this Listing!");
        return res.redirect(`/listings/${id}`);
    } 
    next();
};

module.exports.validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
          let errMsg = error.details.map((el) => el.message).join(",");
          throw new ExpressError(400, error);
        } else {
            next();
        }
};

module.exports.validateReview = (req, res,next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
          let errMsg = error.details.map((el) => el.message).join(",");
          throw new ExpressError(400, error);
        } else {
            next();
        }
};

module.exports.isReviewAuthor = async (req, res, next) => {
   let {id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review.author._id.equals(res.locals.currentUser._id)) { 
        req.flash("error", "You are not the author of this Review !");
        return res.redirect(`/listings/${id}`);
    } 
    next();
};