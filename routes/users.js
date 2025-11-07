const express = require("express");
const { check, validationResult } = require("express-validator");
const User = require("../models/user");
const bcrypt = require("bcryptjs")
const router = express.Router();

// @route POST /api/users/
// @desc Register new user
// @access Public
router.post(
	"/",
	[
		check("name", "Please enter name.").not().isEmpty(),
		check("email", "Please enter a valid email").isEmail(),
		check("password", "Length should not less than 5 characters").isLength({
			min: 5,
		}),
	],
	async (req, res) => {
		const errors = validationResult(req);

		if (!errors.isEmpty()) {
			return res.status(400).json({ error: errors.array() });
		}
		const { password, name, email } = req.body;

		const exists = await User.findOne({ email });

		if (exists) {
			return res.status(400).json({ msg: "User already exists!" });
		}

		const salt = await bcrypt.genSalt(10);
		const hash = await bcrypt.hash(password, salt);

		const newUser = new User({ name, email, password: hash });
		const user = await newUser.save();
		return res.status(201).json({ user});
	}
);

module.exports = router;
