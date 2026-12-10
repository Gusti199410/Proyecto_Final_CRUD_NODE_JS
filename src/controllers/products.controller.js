
import {
    getAllProducts,
    getProductById,
    createProduct,
    deleteProduct
} from '../services/products.service.js';

// Obtener todos los productos
export const getProducts = async (req, res) => {
    try {
        const products = await getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener producto por ID
export const getProduct = async (req, res) => {
    try {
        const product = await getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Crear producto
export const addProduct = async (req, res) => {
    try {
        console.log('Datos recibidos:', req.body);

        const product = req.body;

        if (!product || Object.keys(product).length === 0) {
            return res.status(400).json({
                error: 'Debes enviar los datos del producto'
            });
        }

        const newProduct = await createProduct(product);

        res.status(201).json({
            message: 'Producto creado correctamente',
            product: newProduct
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

// Eliminar producto
export const removeProduct = async (req, res) => {
    try {
        const deleted = await deleteProduct(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            message: 'Producto eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
