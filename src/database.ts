import { Pool } from 'pg';
import 'dotenv/config';

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export const initializeDb = async () => {
  const client = await pool.connect();
  try {
    console.log("Conectado ao PostgreSQL!");

    // Cria a tabela de usuários
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Tabela 'users' verificada/criada.");

    // Cria a tabela de agendamentos
    await client.query(`
      CREATE TABLE IF NOT EXISTS appointments (
        id SERIAL PRIMARY KEY,
        patient_id INT NOT NULL,
        doctor_id INT NOT NULL,
        appointment_time TIMESTAMP NOT NULL,
        status VARCHAR(50) DEFAULT 'AGENDADA',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_patient FOREIGN KEY(patient_id) REFERENCES users(id),
        CONSTRAINT fk_doctor FOREIGN KEY(doctor_id) REFERENCES users(id)
      );
    `);
    console.log("Tabela 'appointments' verificada/criada.");

  } catch (err) {
    console.error("Erro ao inicializar o banco de dados:", err);
    process.exit(1);
  } finally {
    client.release();
  }
};