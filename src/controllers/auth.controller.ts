import { Request, Response } from 'express';
import * as AuthService from '../services/auth.service';

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await AuthService.register(name, email, password, role);
    // Não retornar o hash da senha
    const { password_hash, ...userWithoutPassword } = user;
    res.status(201).json(userWithoutPassword);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { token } = await AuthService.login(email, password);
    res.status(200).json({ token });
  } catch (error) {
    res.status(401).json({ message: (error as Error).message });
  }
};