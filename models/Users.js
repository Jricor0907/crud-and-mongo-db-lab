const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    id: {
        type: Number,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true
    },

    username: {
        type: String
    }

},
{
    collection: "users"
});

module.exports = mongoose.model("User", userSchema);