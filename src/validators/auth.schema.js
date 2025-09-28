import {z} from "zod";

export const registerSchema = z.object({
    name:z.string({required_error:"İsim zorunludur"})
    .trim()
    .min(2,"İsim en az 2 karakter olamlı")
    .max(80,"İsim en fazla 80 karakter olmalı"),
    email:z
    .string({required_error:"E-posta zorunludur"})
    .trim()
    .toLowerCase()
    .email("Geçerli bir e posta giriniz"),
    password:z
    .string({required_error:"Paraola zorunludur"})
    .min(6,"Paraola en az 6 karakter olmaı")
    .max(128,"Parola en fazla 128 karakter olmalı"),

});

export const loginSchema = z.object({
     email:z
    .string({required_error:"E-posta zorunludur"})
    .trim()
    .toLowerCase()
    .email("Geçerli bir e posta giriniz"),
    password:z
    .string({required_error:"Paraola zorunludur"})
    .min(6,"Paraola en az 6 karakter olmalı")
    .max(128,"Parola en fazla 128 karakter olmalı"),
});