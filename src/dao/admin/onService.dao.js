import User from "../../models/user.model.js";

class OnServiceDao {
  async getAllOnService() {
    const users = await User.find({ onService: true });
    if (!users || users.length === 0) {
      throw new Error("No hay usuarios en servicio.");
    }

    return users;
  }
  async getAllOffService() {
    const users = await User.find({ onService: false });
    return users;
  }

  async setOnService(userId) {
    const user = await User.findByIdAndUpdate(
      userId,
      { onService: true },
      { new: true }
    );
    return user;
  }

  async setOffService(userId) {
    const user = await User.findByIdAndUpdate(
      userId,
      { onService: false },
      { new: true }
    );
    return user;
  }
}

const onServiceDao = new OnServiceDao();

export default onServiceDao;
