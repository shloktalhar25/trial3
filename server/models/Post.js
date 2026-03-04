const mongoose = require('mongoose');
const postSchema = new mongoose.Schema({
  imageUrl: {
    type: String,
    required: true
  },
  likes: {
    type: Number,
    default: 0
  }
});
module.exports = mongoose.model('Post', postSchema);
