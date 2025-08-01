import { pool } from '../database';

export const createAppointment = async (patientId: number, doctorId: number, appointmentTime: string) => {
  const time = new Date(appointmentTime);

  if (time < new Date()) {
    throw new Error("Não é possível agendar no passado.");
  }

  const { rows } = await pool.query(
    `SELECT id FROM appointments WHERE doctor_id = $1 AND appointment_time = $2 AND status = 'AGENDADA'`,
    [doctorId, appointmentTime]
  );

  if (rows.length > 0) {
    throw new Error("Horário indisponível.");
  }

  const result = await pool.query(
    `INSERT INTO appointments (patient_id, doctor_id, appointment_time) VALUES ($1, $2, $3) RETURNING *`,
    [patientId, doctorId, appointmentTime]
  );
  return result.rows[0];
};

export const getAvailability = async (doctorId: number, date: string) => {
    const day = new Date(date);
    const availableSlots = [];
    const DOCTOR_WORKING_HOURS = { start: 9, end: 17 };

    const { rows: existingAppointments } = await pool.query(
        `SELECT appointment_time FROM appointments WHERE doctor_id = $1 AND appointment_time::date = $2 AND status = 'AGENDADA'`,
        [doctorId, date]
    );
    const bookedTimes = existingAppointments.map(a => new Date(a.appointment_time).getTime());

    for (let hour = DOCTOR_WORKING_HOURS.start; hour < DOCTOR_WORKING_HOURS.end; hour++) {
        const slotTime = new Date(day);
        slotTime.setUTCHours(hour, 0, 0, 0);

        if (!bookedTimes.includes(slotTime.getTime())) {
            availableSlots.push(slotTime.toISOString());
        }
    }
    return availableSlots;
};