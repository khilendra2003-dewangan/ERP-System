import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: {
        type: String,
        enum: ["student", "parents", "teacher", "admin"],
        default: "student"
    },
    phone: String,
    address: String,


}, { timestamps: true })

const User = mongoose.model("User", userSchema)

export default User