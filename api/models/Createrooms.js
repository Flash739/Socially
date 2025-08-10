const mongoose = require("mongoose");

const Createroom = new mongoose.Schema(
  {
    roomname:{
        type:String
    },
    userId:{
        type:String
    },
    
  },
  { timestamps: true }
);

module.exports = mongoose.model("Createroom", Createroom);
