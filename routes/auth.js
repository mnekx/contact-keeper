const express = require("express");
const auth = require("../middlewares/auth");
const { check } = require("express-validator");
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const config = require("config");

const router = express.Router();

// @route GET /api/auth
// @desc Get logged in user
// @access Private
router.get("/", auth, async (req, res) => {
	try {
		const user = await User.findById(req.user.id).select("-password");
		return res.status(200).json(user);
	} catch (error) {
		console.error(error.message);
		return res.status(500).json({ msg: "Server error!" });
	}
});

// @route POST /api/auth
// @desc Login  user
// @access Public
router.post(
	"/",
	[
		check(
			"password",
			"Please enter password of atleast 5 characters!"
		).isLength({ min: 5 }),
	],
	async (req, res) => {
		const { password, email } = req.body;

		const existing = await User.findOne({ email });

		if (!existing) {
			return res.status(404).json({ msg: "User not found!" });
		}

		const isMatch = await bcrypt.compare(password, existing.password);

		if (!isMatch) {
			return res.status(401).json({ msg: "Invalid Credentials!" });
		}

		try {
			const token = jwt.sign(
				{ user: { id: existing.id } },
				config.get("jwtSecret"),
				{ expiresIn: "1h" }
			);
			return res.status(200).json({ token });
		} catch (error) {
			console.error(error);
			return res.status(500).send("Invalid token!");
		}
	}
);

module.exports = router;
