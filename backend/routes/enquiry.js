const express = require("express");
const router = express.Router();
const Enquiry = require("../models/Enquiry");
const { validateEnquiry } = require("../middleware/validate");

// POST /api/enquiry — Register interest in workshop
router.post("/", validateEnquiry, async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // Check for duplicate email enquiry
    const existingEnquiry = await Enquiry.findOne({ email: email.toLowerCase() });
    if (existingEnquiry) {
      return res.status(409).json({
        success: false,
        message: "You have already registered your interest. Our team will reach out to you shortly!",
      });
    }

    const enquiry = new Enquiry({
      name,
      email,
      phone,
      ipAddress: req.ip || req.connection.remoteAddress,
    });

    await enquiry.save();

    res.status(201).json({
      success: true,
      message: "Registration successful! We'll contact you within 24 hours.",
      data: {
        id: enquiry._id,
        name: enquiry.name,
        email: enquiry.email,
        registeredAt: enquiry.createdAt,
      },
    });
  } catch (error) {
    console.error("Enquiry POST error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong on our end. Please try again later.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

// GET /api/enquiry — List all enquiries (admin use)
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const total = await Enquiry.countDocuments();
    const enquiries = await Enquiry.find()
      .select("-ipAddress")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      data: enquiries,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
        limit,
      },
    });
  } catch (error) {
    console.error("Enquiry GET error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch enquiries" });
  }
});

module.exports = router;
