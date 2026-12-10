
import {
    signInWithEmailAndPassword
} from 'firebase/auth';

import { auth } from '../config/firebase.js';

export const loginUser = async (email, password) => {

    const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
    );

    const token = await userCredential.user.getIdToken();

    return token;
};
