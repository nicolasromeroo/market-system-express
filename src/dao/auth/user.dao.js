import User from "../../models/user.model.js";

class UserDao {
    async create(data) {
        const user = await User.create(data)
        return user
    }

    async getById(id) {
        const user = await User.findById(id)
        return user
    }

    async getByUsername(username) {
        const user = await User.findOne({ username })
        return user
    }

    async getByEmail(email) {
        const user = await User.findOne({ email })
        return user
    }

    async update(id, data) {
        const userUpdated = await User.findByIdAndUpdate(id, data, { new: true })
        return userUpdated
    }

    async deleteMany() {
        const user = await User.deleteMany()
        return user
    }

    async delete(id) {
        const userDeleted = await User.findByIdAndDelete(id)
        return userDeleted
    }
}

const userDao = new UserDao()

export default userDao