import { Router } from 'express';
import authenticateToken from '../../../middlewares/auth.js';
import { addJob, getAllJobs, getAllJobsByCategoryId, getAllJobsByCompanyId, getJobById, editJobById, deleteJobById } from '../controller/jobs-controller.js';
import { validate } from '../../../middlewares/validate.js';
import { jobPayloadSchema, editJobPayloadSchema } from '../validator/schema.js';

const router = Router();

router.post('/jobs', authenticateToken, validate(jobPayloadSchema), addJob);
router.get('/jobs', getAllJobs);
router.get('/jobs/company/:companyId', getAllJobsByCompanyId);
router.get('/jobs/category/:categoryId', getAllJobsByCategoryId);
router.get('/jobs/:id', getJobById);
router.put('/jobs/:id', authenticateToken, validate(editJobPayloadSchema), editJobById);
router.delete('/jobs/:id', authenticateToken, deleteJobById);

export default router;
