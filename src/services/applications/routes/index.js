import { Router } from 'express';
import authenticateToken from '../../../middlewares/auth.js';
import { validate } from '../../../middlewares/validate.js';
import { applicationPayloadSchema, editApplicationPayloadSchema } from '../validator/schema.js';
import { addApplication, getAllApplications, getApplicationById, getApplicationsByJobId, getApplicationsByUserId, editApplicationById, deleteApplicationById } from '../controller/application-controller.js';

const router = Router();

router.post('/applications', authenticateToken, validate(applicationPayloadSchema), addApplication);
router.get('/applications', authenticateToken, getAllApplications);
router.get('/applications/user/:userId', authenticateToken, getApplicationsByUserId);
router.get('/applications/job/:jobId', authenticateToken, getApplicationsByJobId);
router.get('/applications/:id', authenticateToken, getApplicationById);
router.put('/applications/:id', authenticateToken, validate(editApplicationPayloadSchema), editApplicationById);
router.delete('/applications/:id', authenticateToken, deleteApplicationById);

export default router;
