
import {
    collection,
    getDocs,
    getDoc,
    doc,
    addDoc,
    deleteDoc
} from 'firebase/firestore';

import { db } from '../config/firebase.js';

// Referencia a la colección products
const productsCollection = collection(db, 'products');

// Obtener todos los productos
export const getAllProducts = async () => {
    const snapshot = await getDocs(productsCollection);

    return snapshot.docs.map(document => ({
        id: document.id,
        ...document.data()
    }));
};

// Obtener producto por ID
export const getProductById = async (id) => {
    const productRef = doc(db, 'products', id);
    const snapshot = await getDoc(productRef);

    if (!snapshot.exists()) {
        return null;
    }

    return {
        id: snapshot.id,
        ...snapshot.data()
    };
};

// Crear producto
export const createProduct = async (product) => {
    const newProduct = await addDoc(productsCollection, product);

    return {
        id: newProduct.id,
        ...product
    };
};

// Eliminar producto
export const deleteProduct = async (id) => {
    const productRef = doc(db, 'products', id);
    const snapshot = await getDoc(productRef);

    if (!snapshot.exists()) {
        return false;
    }

    await deleteDoc(productRef);

    return true;
};
