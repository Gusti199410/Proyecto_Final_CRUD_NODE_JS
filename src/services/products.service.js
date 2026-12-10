
import {
    getAllProducts as getAllProductsModel,
    getProductById as getProductByIdModel,
    createProduct as createProductModel,
    deleteProduct as deleteProductModel
} from '../models/products.model.js';

// Obtener todos los productos
export const getAllProducts = async () => {
    return await getAllProductsModel();
};

// Obtener producto por ID
export const getProductById = async (id) => {
    return await getProductByIdModel(id);
};

// Crear producto
export const createProduct = async (product) => {
    return await createProductModel(product);
};

// Eliminar producto
export const deleteProduct = async (id) => {
    return await deleteProductModel(id);
};
