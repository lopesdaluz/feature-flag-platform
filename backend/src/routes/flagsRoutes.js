const express = require("express");
const router = express.Router();
const { getFlags, updateFlag } = require("../controllers/flagsController");

//these tells express to use the flags function from the controller(endpoints)
router.get("/", getFlags);
router.patch("/:name", updateFlag); // <--- PATCH route

module.exports = router;
