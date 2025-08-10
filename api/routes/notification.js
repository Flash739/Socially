const router = require("express").Router();
const Notification = require("../models/notification");

//add

router.post("/", async (req, res) => {
  const newMessage = new Notification(req.body);

  try {
    const savedMessage = await newMessage.save();
    res.status(200).json(savedMessage);
  } catch (err) {
    res.status(500).json(err);
  }
});


//get

router.get("/:likedof", async (req, res) => {
  try {
    const messages=await Notification.find( { $and: [ { likedof: req.params.likedof}, { seen: "false" } ] } )

 console.log("likeof");
  console.log(messages)
  
  var output = [{image:"",message:""}];
  for (var i=0; i < messages.length ; ++i)
  {    
  output.push(

        {
          image:"https://cutshort-data.s3.amazonaws.com/cloudfront/public/companies/5809d1d8af3059ed5b346ed1/logo-1615367026425-logo-v6.png",
          message : `Your post was liked by ${messages[i].likedby}`,
        
        }
      );
  }
  console.log(output);
  res.status(200).json(output);
 

  return output;
  
  
  } catch (err) {
    res.status(500).json(err);
  }

  

});

router.post("/likethis", async (req, res) => {
  try {
    const Newnotification=new Notification(req.body);
    const messages=await Newnotification.save();
console.log("save like");
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json(err);
  }
});


router.delete("/delete/:likedof", async (req, res) => {
  try {
  console.log(req.params.likedof)
    await Notification.deleteMany({likedof:req.params.likedof})
    res.status(200).json("Like deleted");
    console.log("delete");
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

module.exports = router;
