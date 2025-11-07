const express = require("express");
const { check, validationResult } = require("express-validator");
const Contact = require("../models/contact");
const auth = require("../middlewares/auth");

const router = express.Router();

// @route GET /api/contacts/
// @desc Get all contacts
// @access Private
router.get("/", auth, async (req, res) => {
	const contacts = await Contact.find({ user: req.user.id });
	res.status(200).json(contacts);
});

// @route GET /api/contacts/:id
// @desc Get a contact
// @access Private
router.get("/:id", auth, async (req, res) => {
	const contact = await Contact.findById(req.params.id);
	res.status(200).json(contact);
});

// @route POST /api/contacts/
// @desc Create new contact
// @access Private
router.post(
	"/",
	[
		auth,
		[
			check("name", "Please enter a name!").not().isEmpty(),
			check("phone", "Please enter a phone number!").isLength({
				min: 10,
				max: 10,
			}),
			check("email", "Please enter a valid email").isEmail(),
		],
	],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			console.log(errors.array());
			return res.status(400).json(errors.array());
		}

		const { name, email, phone } = req.body;

		const newContact = new Contact({ name, email, phone, user: req.user.id });

		try {
			const contact = await newContact.save();
			res.status(201).json(contact);
		} catch (error) {
			console.error(error);
			res.status(500).json({ msg: "Server error!" });
		}
	}
);

// @route PUT /api/contacts/:id
// @desc update a contact
// @access Private
router.put(
	"/:id",

	auth,
	async (req, res) => {
		const foundContact = await Contact.findById(req.params.id);

		if (!foundContact)
			return res.status(404).json({ msg: "Contact not found!" });

		if (foundContact.user.toString() !== req.user.id)
			return res.status(403).json({ msg: "Action not allowed!" });

		const { name, email, phone } = req.body;

		if (name) foundContact.name = name;
		if (email) foundContact.email = email;
		if (phone) foundContact.phone = phone;

		try {
			const toSave = await Contact.findByIdAndUpdate(
				req.params.id,
				foundContact,
				{ new: true }
			);

			const updatedContact = await toSave.save();

			return res.status(200).json(updatedContact);
		} catch (error) {
			console.error(error);
			return res.status(500).json({ msg: "Server error!" });
		}
	}
);

// @route DELETE /api/contacts/:id
// @desc Delete a contact
// @access Private
router.delete("/:id", auth, async (req, res) => {
	const foundContact = await Contact.findById(req.params.id);

	if (!foundContact) return res.status(404).json({ msg: "Contact not found!" });

	if (foundContact.user.toString() !== req.user.id)
		return res.status(403).json({ msg: "Action not allowed!" });

	try {
		await Contact.findByIdAndDelete(req.params.id);

		return res.status(200).json({ msg: "Contact deleted!" });
	} catch (error) {
		console.error(error);
		return res.status(500).json({ msg: "Server error!" });
	}
});

module.exports = router;
