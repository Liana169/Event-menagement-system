import CryptoJS from 'crypto-js';
import md5 from 'md5';
import dotenv from 'dotenv';

dotenv.config();

export const generateToken = (email) => {
    return md5(Date.now().toString() + email);
};

export const encrypt = (token) => {
    return CryptoJS.AES.encrypt(token, process.env.CRYPTO_SECRET).toString();
};

export const decrypt = (encryptedToken) => {
    const bytes = CryptoJS.AES.decrypt(encryptedToken, process.env.CRYPTO_SECRET);
    return bytes.toString(CryptoJS.enc.Utf8);
}