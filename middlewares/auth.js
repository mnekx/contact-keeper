const jwt = require("jsonwebtoken");
const config = require("config");

const splitAuthHeader = (header, res) => {
	if (!header)
		return res.status(401).json({ msg: "Missing Authorization header" });
	const split = header.split(" ");

	if (!split[0] === "Bearer")
		return res.status(401).json({ msg: "Invalid Header!" });

	const token = split[1];
	return token;
};

module.exports = async (req, res, next) => {
	const header = req.headers["authorization"];
	const token = splitAuthHeader(header, res);

	if (!token) {
		return res.status(401).json({ msg: "Missing token!" });
	}

	try {
		const decode = await jwt.verify(token, config.get("jwtSecret"));
		req.user = decode.user;
		next();
	} catch (error) {
		console.error(error.message);
		return res.status(403).json({ msg: "Invalid token!" });
	}
};
