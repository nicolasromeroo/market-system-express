import mongoose, { Schema } from "mongoose"

const addressCollection = "addresses"

const addressSchema = new Schema({
    userId: {
        tyoe: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    street: {
        type: String
    },
    city: {
        type: String,
    },
    state: {
        type: String
    },
    postal: {
        type: String
    },
    country: {
        type: String
    },
    isDefault: {
        type: Boolean,
        default: false
    }
})

const Address = mongoose.model("Address", addressSchema, addressCollection)

export default Address