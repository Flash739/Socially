const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    UserId:{
type:String,
    },
    friends:{
        type: Array,  
        default:[],   
    },
    requestfriend:{
       type: Array, 
       default:[],
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Friendsandrequest", MessageSchema);
