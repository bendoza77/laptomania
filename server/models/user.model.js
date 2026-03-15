const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
require("dotenv").config();

const userSchema = new mongoose.Schema({

    fullname: {
        type: String,
        require: [true, "User fullname is required"],
        lowercase: true
    },

    email: {
        type: String,
        require: [true, "User email is required"],
        validate: [validator.isEmail, "Please provide valid email"],
        unique: [true, "User email must be unique"],
        lowercase: true
    },

    password: {
        type: String,
        require: [true, "User password is required"],
        minlength: 5,
        maxlength: 20,
        Selection: false
    },

    role: {
        type: String,
        enum: ["user", "amdin", "moderator"],
        default: "user"
    },

    isVerified: {
        type: Boolean,
        default: false,
    },

    isActive: {
        type: Boolean,
        default: true
    },

    phoneNumber: {
        type: Number,
        require: [true, "User phone number is requried"],
        unique: [true, "User phone number must be unique"]
    },

    verificationCode: {
        type: String,
        require: true
    },

    provider: {
        type: String,
        require: true
    },

    providerId: {
        type: String,
        require: true
    }

}, { timestamps: true })

userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 12);
})

userSchema.methods.comparePassword = async (candidate, password) => {

    return await bcrypt.compare(candidate, password);

}

userSchema.methods.signToken = function () {
    return jwt.sign({id: this._id, role: this.role}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRE});
}

userSchema.methods.createVerificationCode = function () {
    const code = crypto.randomBytes(12).toString("hex");
    this.verificationCode = code;
    return code;
}

const User = mongoose.model("Users", userSchema);

module.exports = User;