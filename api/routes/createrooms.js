const router = require("express").Router();
const Createroom = require("../models/Createrooms");

//add

router.post("/", async (req, res) => {
  const newMessage = new Createroom({
    roomname:req.body.roomname,
    userId:req.body.userId

  });

  try {
    const savedMessage = await newMessage.save();
    res.status(200).json(savedMessage);
  } catch (err) {
    res.status(500).json(err);
  }
});

//get

router.get("/:roomname", async (req, res) => {
 
    try {
    const messages = await Createroom.find({
        roomname: req.params.roomname,
    });
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
