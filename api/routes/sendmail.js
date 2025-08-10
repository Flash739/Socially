const router = require("express").Router();

var nodemailer = require('nodemailer');


router.post("/feedback", async (req, res) => {
console.log(req.body.from);
console.log(req.body.passcode1);

var transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: req.body.from,
    pass: req.body.passcode1
  }
});

var mailOptions = {
  from: req.body.from,
  to: 'harsh.1923cs1150@kiet.edu',
  subject: 'Feedback',
  text: req.body.feedback
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});
});
module.exports=router