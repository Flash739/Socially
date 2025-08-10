const router = require("express").Router();
const Conversation = require("../models/Friendsandrequest");

//add

router.post("/request", async (req, res) => {
   

const newConversation = new Conversation({
    UserId:req.body.userid,
   requestfriend : [req.body.senderId],
  });
  try{
  await newConversation.save();

    res.status(200).json(savedMessage);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;


