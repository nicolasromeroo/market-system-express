import productDao from "../../dao/ecommerce/product.dao.js";

export const addProduct = async (req, res) => {
  const { title, description, stock, price, tags } = req.body;

  try {
    const product = await productDao.create({
      title,
      description,
      stock,
      price,
      tags,
    });

    return res
      .status(200)
      .json({ msg: "Producto agregado con éxito." }, product);
  } catch (err) {
    return res.status(500).json({ msg: "Error al añadir producto." });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await productDao.getAll();

    return res.status(200).json(products);
  } catch (err) {
    console.error(err)
    return res.status(500).json({ msg: "Error al obtener los productos." });
  }
};

export const getProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await productDao.getById(id);

    return res.status(200).json(product);
  } catch (err) {
    return res.status(500).json({ msg: "Error al obtener producto." });
  }
};

export const updateProduct = async (req, res) => {
  const { title, description, stock, price } = req.body;
  const { id } = req.params;

  try {
    const updatedProduct = await productDao.update(id, {
      title,
      description,
      stock,
      price,
    });

    return res.status(200).json(updatedProduct);
  } catch (err) {
    return res.status(500).json({ msg: "Error al actualizar producto." });
  }
};

export const updateProductTags = async (req, res) => {
  const { productId } = req.params;
  const { tags } = req.body;

  try {
    const newTag = await productDao.updateProductTag(productId, tags);

    return res
      .status(200)
      .json({ msg: "Etiqueta  cambiada con éxito.", newTag });
  } catch (err) {
    console.error(err);
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedProduct = await productDao.delete(id);

    return res.status(200).json(deletedProduct);
  } catch (err) {
    return res.status(500).json({ msg: "Error al eliminar producto." });
  }
};
