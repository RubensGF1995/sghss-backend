import { pool } from '../database';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (name: string, email: string, password: string, role: 'Paciente' | 'Profissional' | 'Admin') => {
  if (!name || !email || !password || !role) {
      throw new Error("Todos os campos são obrigatórios: nome, email, senha e perfil.");
  }
  
  const salt = await bcrypt.genSalt(10);
  const password_hash = await bcrypt.hash(password, salt);

  const { rows } = await pool.query(
    'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, email.toLowerCase(), password_hash, role]
  );
  return rows[0];
};

export const login = async (email: string, password: string) => {
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);
  const user = rows[0];

  if (!user) {
    throw new Error('Credenciais inválidas.'); // Usuário não encontrado
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password_hash);
  if (!isPasswordMatch) {
    throw new Error('Credenciais inválidas.'); // Senha incorreta
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("Chave secreta JWT não configurada.");
  }

  const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '8h' });

  return { token };
};