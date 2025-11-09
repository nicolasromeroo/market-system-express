import mongoose, { Schema } from "mongoose"

const refreshTokensCollection = "refreshTokens"

const refreshTokenSchema = new Schema({
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    token: {
        type: String
    },
    expiresAt: {
        type: Date,
        required: true
    }
})

const RefreshToken = mongoose.model("RefreshToken", refreshTokenSchema, refreshTokensCollection)

export default RefreshToken