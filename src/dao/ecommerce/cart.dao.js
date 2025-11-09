import Cart from "../../models/cart.model.js";

class CartDao {
  async create(data) {
    const cart = await Cart.create(data);
    return cart;
  }

  async getCartByUserId(userId) {
    const cart = await Cart.findOne({ userId });
    if (!cart)
      cart = await this.create({
        userId,
        products: [],
      });

    return cart;
  }

  async addProductToCart(userId, productId) {
    const cart = await this.getCartByUserId(userId);

    const productIndex = cart.products.findIndex((p) =>
      p.productId.equals(productId)
    );

    if (productIndex > -1) {
      cart.products[productIndex].quantity += 1;
    } else {
      cart.products.push({ productId, quantity });
    }

    await cart.save();

    return cart;
  }

  async removeProductFromCart(userId, productId) {
    const cart = await this.getCartByUserId(userId);

    cart.products = cart.products.filter((p) => !p.productId.equals(productId));

    await cart.save();

    return cart;
  }

  async updateProductQuantity(userId, productId, newQuantity) {
    const cart = await this.getCartByUserId(userId);

    const productIndex = cart.products.findIndex((p) =>
      p.productId.equals(productId)
    );
    if (productIndex === -1) {
      throw new Error("Producto no encontrado en el carrito.");
    }

    if (newQuantity <= 0) {
      cart.products = cart.products.filter(
        (p) => !p.productId.equals(productId)
      );
    } else {
        cart.products[productIndex].quantity = newQuantity
    }

    await cart.save()

    return cart
  }
}
