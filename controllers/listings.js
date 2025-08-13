const axios = require("axios");
const Listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
        const allListings = await Listing.find({})
        res.render("listings/index.ejs", {allListings});
    };

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
    .populate({
        path: "reviews",
        populate: {
            path: "author"
        },
    })
    .populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {
    try {
        const { location } = req.body.listing;
        const newListing = new Listing(req.body.listing);
        newListing.owner = req.user._id;

        // Step 1: Geocode using OSM Nominatim
        if (location) {
            try {
                const geoRes = await axios.get(
                    "https://nominatim.openstreetmap.org/search",
                    {
                        params: {
                            q: location,
                            format: "json",
                            limit: 1
                        },
                        headers: {
                            "User-Agent": "Wanderlust/1.0 (navyasolanki301@gmail.com)"
                        }
                    }
                );

                if (geoRes.data.length > 0) {
                    const lon = parseFloat(geoRes.data[0].lon);
                    const lat = parseFloat(geoRes.data[0].lat);

                    newListing.geometry = {
                        type: "Point",
                        coordinates: [lon, lat] // GeoJSON format
                    };
                }
            } catch (geoErr) {
                console.error(`Geocoding failed for ${location}:`, geoErr.message);
            }
        }

        // Step 2: If image uploaded
        if (req.file) {
            newListing.image = {
                url: req.file.path,
                filename: req.file.filename
            };
        }

        await newListing.save();
        req.flash("success", "New listing created!");
        res.redirect("/listings");
    } catch (err) {
        next(err);
    }
};

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250")
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;  
   let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }

    // Update basic fields
    Object.assign(listing, req.body.listing);

    // If location changed, re-geocode
    if (req.body.listing.location && req.body.listing.location.trim() !==  listing.location) {
        try {
            const geoRes = await axios.get("https://nominatim.openstreetmap.org/search", {
                params: {
                    q: req.body.listing.location,
                    format: "json",
                    limit: 1
                },
                headers: {
                    "User-Agent": "Wanderlust/1.0 (navyasolanki301@gmail.com)"
                }
            });

            if (geoRes.data.length > 0) {
                const lon = parseFloat(geoRes.data[0].lon);
                const lat = parseFloat(geoRes.data[0].lat);

                listing.geometry = {
                    type: "Point",
                    coordinates: [lon, lat]
                };
            }
        } catch (geoErr) {
            console.error(` Geocoding failed for ${req.body.listing.location}:`, geoErr.message);
        }
    }


    if (typeof req.file !== "undefined") {
    let url= req.file.path;
    let filename= req.file.filename;
    listing.image = { url, filename };
    await listing.save();
    }
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};