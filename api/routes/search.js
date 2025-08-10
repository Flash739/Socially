const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");

//REGISTER

//LOGIN
router.get("/:query", async (req, res) => {
console.log(req.params.query);
  try {

    const user = await User.find({ username: new RegExp(req.params.query,'i') });
  res.status(200).json(user);
  console.log(user);
  } catch (err) {
    res.status(500).json(err)
  }
    
});

module.exports = router;
