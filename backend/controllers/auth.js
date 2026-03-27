import * as z from "zod";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../prisma.js";

export async function authRegister(req, res) {
    try {
        // validation
        const userReq = z.object({
            fullname: z.string().min(6, "fullName minimal 6 karakter"),
            username: z.string().min(6, "username minimal 6 karakter"),
            email: z.string().email("inputan email tidak valid"),
            password: z.string().min(8, "password minimal 8 karakter")
        })

        const validated = userReq.parse(req.body)

        // cek apakah email dan username sudah ada atau tidak
        const emailExisting = await prisma.user.findUnique({
            where: {
                email: validated.email
            }
        })

        if (emailExisting) {
            return res.status(400).json({
                message: "email sudah terdaftar silahkan gunakan email lain"
            })
        }

        const usernameExisting = await prisma.user.findUnique({
            where: {
                username: validated.username
            }
        })

        if (usernameExisting) {
            return res.status(400).json({
                message: "username sudah terdaftar silahkan gunakan username lain"
            })
        }

        // enkripsi password 
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(validated.password, saltRounds);

        // insert data ke database
        const newUser = await prisma.user.create({
            data: {
                fullname: validated.fullname,
                username: validated.username,
                email: validated.email,
                password: hashedPassword
            }
        })

        // buat JWT token
        const token = jwt.sign(
            { userId: newUser.id, email: newUser.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(201).json({
            message: "User berhasil dibuat",
            data: {
                user: {
                    id: newUser.id,
                    username: newUser.username,
                    email: newUser.email,
                    fullname: newUser.fullname
                },
                token: token
            }
        })

    } catch (err) {
        if (err instanceof z.ZodError) {
            return res.status(400).json({
                message: "Validation error",
                errors: err.errors
            })
        }
        
        console.error("Register error:", err);
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

export async function authLogin(req, res) {
    try {
        // validation
        const loginReq = z.object({
            email: z.string().email("inputan email tidak valid"),
            password: z.string().min(1, "password tidak boleh kosong")
        })

        const validated = loginReq.parse(req.body)

        // cari user berdasarkan email
        const user = await prisma.user.findUnique({
            where: {
                email: validated.email
            }
        })

        if (!user) {
            return res.status(401).json({
                message: "Email atau password salah"
            })
        }

        // cek password
        const validPassword = await bcrypt.compare(validated.password, user.password);

        if (!validPassword) {
            return res.status(401).json({
                message: "Email atau password salah"
            })
        }

        // buat JWT token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: "Login berhasil",
            data: {
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    fullname: user.fullname
                },
                token: token
            }
        })

    } catch (err) {
        if (err instanceof z.ZodError) {
            return res.status(400).json({
                message: "Validation error",
                errors: err.errors
            })
        }
        
        console.error("Login error:", err);
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}