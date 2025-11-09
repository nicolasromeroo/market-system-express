import Address from "../../models/address.model.js";

class AddressDao {
    // agregar direccion
    async addAddress(userId, data) {
        const address = await Address.create({
            userId,
            ...data
        })

        return address
    }

    // ubtener direccion del usuario (userId)
    async getUserAddress(userId) {
        const address = await Address.findOne({ userId })

        return address
    }

    // actualizar direccion
|
    // borrar direccion

    // setear direccion por default
}
