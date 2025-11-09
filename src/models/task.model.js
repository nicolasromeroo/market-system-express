import mongoose, { Schema } from "mongoose";

const tasksCollection = "tasks"

const taskSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User" 
    },
    title: {
        type: String,
    },
    description: {
        type: string
    },
    isComplete: {
        type: Boolean,
        default: false
    }
})

const Task = mongoose.model("Task", taskSchema, tasksCollection)

export default Task