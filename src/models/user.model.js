import mongoose, { Schema } from "mongoose"

const usersCollection = "users"

const userSchema = new Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum:[ 'operator', 'user', 'admin'],
        default: 'user'
    },
    onService: {
        type: Boolean,
        default: false
    }
})

const User = mongoose.model("User", userSchema, usersCollection)

export default User