const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema(
  {
    seen: {
      type: "String",
    },
    
    likedby: {
      type: "String",
    },
    likedof: {
        type: "String",
      },
      postId:{
        type:"String",
      }

 
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", NotificationSchema);
