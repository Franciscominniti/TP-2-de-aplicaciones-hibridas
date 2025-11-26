import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { signToken } from "../utils/jwt.js";

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ error: "El email ya está registrado" });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });

  const token = signToken({ id: user._id, email: user.email });
  res.status(201).json({
    user: { id: user._id, name: user.name, email: user.email },
    token
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "Credenciales inválidas" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ error: "Credenciales inválidas" });

  const token = signToken({ id: user._id, email: user.email });
  res.json({
    user: { id: user._id, name: user.name, email: user.email },
    token
  });
};

export const me = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json({ user });
};
