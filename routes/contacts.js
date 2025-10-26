const express = require("express");

const router = express.Router();

// @route GET /api/contacts/
// @desc Get all contacts
// @access Private
router.get("/", (req, res) => {
	res.send("Get all contacts");
});

// @route GET /api/contacts/:id
// @desc Get a contact
// @access Private
router.get("/:id", (req, res) => {
	const { id } = req.params;
	res.send(`Get contact with id ${id} `);
});

// @route POST /api/contacts/
// @desc Create new contact
// @access Private
router.post("/", (req, res) => {
	res.send("Create new contact");
});

// @route PUT /api/contacts/:id
// @desc update a contact
// @access Private
router.put("/:id", (req, res) => {
	const { id } = req.params;
	res.send(`Update contact with id ${id} `);
});

// @route DELETE /api/contacts/:id
// @desc Delete a contact
// @access Private
router.delete("/:id", (req, res) => {
	const { id } = req.params;
	res.send(`Delete contact with id ${id} `);
});

module.exports = router;
