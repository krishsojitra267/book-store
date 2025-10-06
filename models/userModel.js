const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  bookname: {
    type: String,
    require: true,
  },
  author: {
    type: String,
    require: true,
  },
  price:{
    type: Number,
    require: true,
  },
});

const UserModel = mongoose.model("user", userSchema);

module.exports = { UserModel };

