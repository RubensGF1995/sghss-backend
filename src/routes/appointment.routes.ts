import { Router } from 'express';
import { scheduleAppointment, getDoctorAvailability } from '../controllers/appointment.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// Todas as rotas de agendamento são protegidas
router.use(authMiddleware);

router.post('/', scheduleAppointment);
router.get('/doctor/:doctorId/availability', getDoctorAvailability);

export default router;