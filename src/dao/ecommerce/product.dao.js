import Product from "../../models/product.model.js";

class ProductDao {
  async create(data) {
    const product = await Product.create(data);
    return product;
  }

  async getAll() {
    const products = Product.find();
    return products;
  }

  async getById(id) {
    const product = await Product.findById(id);
    return product;
  }

  async getByTitle(title) {
    const product = await Product.findOne({ title });
    return product;
  }

  async update(id, data) {
    const product = await Product.findByIdAndUpdate(id, data, { new: true });
    return product;
  }

  async delete(id) {
    const product = await Product.findByIdAndDelete(id);
    return product;
  }

  // ruta exclusivamente para cambiar etiquetas del producto
  async updateProductTag(productId, tags) {
    const newProductTag = await Product.findByIdAndUpdate(productId, tags, {
      new: true,
    });
    return newProductTag;
  }

}

const productDao = new ProductDao();

export default productDao;
