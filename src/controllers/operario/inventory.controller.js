// const inventoryController = {
//   addBulk: async (req, res) => {
//     // Lógica para agregar bultos
//     // Actualizar stock
//     // Registrar en inventoryHistory
//   },

//   adjustStock: async (req, res) => {
//     // Lógica para ajustar stock
//     // Validaciones
//     // Registro de movimientos
//   }
// };

import inventoryDao from "../../dao/operario/inventary.dao";

export const getCompleteInventory = async (req, res) => {
  try {
    const inventory = await inventoryDao.getAllInventoryItems();
    return res.status(200).json(inventory);
  } catch (err) {
    return res.status(500).json({ msg: "Error interno del servidor: ", err });
  }
};

// logica para actualizar la cantidad de un producto (por id) del inventario
export const updateStock = async (req, res) => {
  const { productId } = req.params;
  const { operadorId, quantity } = req.body;

  try {
    const updatedProduct = await inventoryDao.updateStock(productId, quantity, operadorId);
   
    return res.status(200).json({
      msg: "Stock actualizado correctamente",
      product: updatedProduct
    });
  } catch (err) {
    return res.status(500).json({ msg: "Error interno del servidor.", err });
  }
};
