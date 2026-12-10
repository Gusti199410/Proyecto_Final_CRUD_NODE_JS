
import { loginUser } from '../services/auth.service.js';

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email y contraseña son obligatorios'
            });
        }

        const token = await loginUser(email, password);

        res.status(200).json({
            message: 'Autenticación exitosa',
            tokenType: 'Bearer',
            token
        });

    } catch (error) {
        res.status(401).json({
            message: 'Error de autenticación'
        });
    }
};
