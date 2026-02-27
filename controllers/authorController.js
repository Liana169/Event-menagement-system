import jwt from 'jsonwebtoken';
import { registerSchema, loginSchema } from "../validation/authorize.js";
import User from "../models/User.js";
import { encrypt } from "../utils/helper.js";
import { sendMail } from "../services/mail.js";
import {uploadUserPicture} from "../middleware/uploads.js";

export const register = async (req, res) => {
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).send({ error: error.details[0].message });

    try {
        const { firstName, lastName, email, password } = req.body;

        const existingUser = await User.findOne({ where: { email: email } });
        if (existingUser) return res.status(400).send({ error: "User already exists" });

        const hashedPassword = encrypt(password);
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });
        const uploadUserPicture = req.file ? req.file.path : null;
        const user = await User.create({
            uploadUserPicture: uploadUserPicture,
        });
        try {
            sendMail(
                email,
                'Welcome!',
                `<h1>Hello ${user.username}</h1>`,
                [{
                    filename: 'file.txt',
                    path:'./uploads/profilePicture-1771342193705-853628860.jpg',

                }
                ]
            ).catch(err => console.error("Mail service issue:", err.message));
        } catch (err) {

        }


        res.status(201).json({ message: "User registered successfully", user: newUser });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error during registration" });
    }
};

export const login = async (req, res) => {
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).send({ error: error.details[0].message });

    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email: email } });
        if (!user) return res.status(404).send({ error: 'User not found' });

        if (user.password !== encrypt(password)) {
            return res.status(401).send({ error: 'Invalid password' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};


