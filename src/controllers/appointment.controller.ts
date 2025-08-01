import { Request, Response } from 'express';
import * as AppointmentService from '../services/appointment.service';

export const scheduleAppointment = async (req: Request, res: Response) => {
  try {
    const { patientId, doctorId, appointmentTime } = req.body;
    const newAppointment = await AppointmentService.createAppointment(patientId, doctorId, appointmentTime);
    res.status(201).json(newAppointment);
  } catch (error) {
    res.status(409).json({ message: (error as Error).message });
  }
};

export const getDoctorAvailability = async (req: Request, res: Response) => {
    try {
        const { doctorId } = req.params;
        const { date } = req.query;
        if (!date || typeof date !== 'string') {
            return res.status(400).json({ message: "Query param 'date' é obrigatória (formato YYYY-MM-DD)." });
        }
        const availability = await AppointmentService.getAvailability(Number(doctorId), date);
        res.status(200).json(availability);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};