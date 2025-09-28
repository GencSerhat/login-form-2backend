import { User } from '../models/User.js';
import {
  hashPassword,
  signAccessToken,
  getAuthCookieOptions,
} from '../utils/auth.js';
import { ENV } from '../config/env.js';
import { verifyPassword } from '../utils/auth.js';

/**
 * POST /api/auth/register
 * Body: { name, email, password }
 */

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    // 1) aynı email var mı?
    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return res.status(400).json({ message: 'Bu e posta zaten kayıtlı' });
    }

    //2) Paraolayı hashle
    const passwordHash = await hashPassword(password);

    //Kullanıcıyı oluştur
    const user = await User.create({
      name,
      email,
      passwordHash,
    });
    //4)Access token üret
    const token = signAccessToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    //5) Httponly cookie olarak ayarla
    res.cookie(ENV.COOKIE_NAME, token, getAuthCookOptions());

    //6) Yanıt (paraola hash asla dönmez)
    return res.status(201).json({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('register error:', err);
    return res
      .status(500)
      .json({ message: 'Kayıt işlemi sırasında beklenmeyen bir hata oluştu.' });
  }
}

export async function login(req,res) {
  try {
    const {email, password} = req.body;

    //1)Kullanıcı var mıParloa hashi seçili değil özellikle ekliyoruz.
   
    const user = await User.findOne({ email }).select("+passwordHash");
    if(!user) {
      return res.status(401).json({message:"E-posta veya parola hatalı"});

    }

    //2)Parola doğru mu?
    const ok = await verifyPassword(password, user.passwordHash);
    if(!ok) {
      return res.status(401).json({message:"E-posta veya parola hatalı"});

    }
    //Token üret 
    const token = signAccessToken({
      id:user._id.toString(),
      email:user.email,
      role:user.role,
    });

    //4)Cookie olarak yaz
    res.cookie(ENV.COOKIE_NAME, token ,getAuthCookieOptions());
    //Yanıt (parolasız)

    return res.status(200).json({
      user: {
        id:user._id.toString(),
        name:user.name,
        email:user.email,
        role:user.role,
      },
    });
  } catch (err) {
    return res
    .status(500)
    .json({message:"Giriş işlemi sırasında beklenmeyen bir hata oluştu."});
  }
  
}
export async function current(_req,res) {
  return res.status(200).json({user:res.req.user});
  
}

export async function logout(_req,res) {
  try {
    res.clearCookie(ENV.COOKIE_NAME,getAuthCookieOptions());
    return res.status(200).json({message:"Çıkış yapıldı"});
  } catch (err) {
    return res
    .status(500)
    .json({message:"Çıkış sırasında beklenmeyen bir hata oluştu"});
  }
  
}