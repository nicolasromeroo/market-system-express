import RefreshToken from "../../models/refreshToken.model.js";

class RefreshTokenDao {
  async storedToken({token, userId}) {
    const refToken = await RefreshToken.findOne({ token, userId });
    return refToken
  }
}

const refreshTokenDao = new RefreshTokenDao()

export default refreshTokenDao
