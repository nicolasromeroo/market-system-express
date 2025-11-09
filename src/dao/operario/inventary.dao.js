import Product from "../../models/product.model.js";

class InventoryDao {
  async getAllInventoryItems() {
    return await Product.find().select(
      "title stock cantidadBultos position expirationDates minStock"
    );
  }

  async updateStock(productId, quantity, operadorId) {
    // Validar que el producto existe
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error("Producto no encontrado");
    }

    // Validar stock suficiente para salidas
    if (quantity < 0 && product.stock + quantity < 0) {
      throw new Error("Stock insuficiente");
    }

    product.stock += quantity;
    product.inventoryHistory.push({
      action: quantity > 0 ? "entrada" : "salida",
      quantity: Math.abs(quantity),
      operador: operadorId,
      fecha: new Date(), 
    });

    return await product.save();
  }
}

const inventoryDao = new InventoryDao();

export default inventoryDao;
