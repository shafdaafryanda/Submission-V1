import { Router } from 'express';
import { validate } from '../../../middlewares/validate.js';
import { companyPayloadSchema } from '../validator/schema.js';
import { addCompany, editCompanyById, getAllCompanies, getCompanyById, deleteCompanyById, checkCompanyExist } from '../controller/companies-controller.js';
import authenticateToken from '../../../middlewares/auth.js';

const router = Router();

router.post('/companies', authenticateToken, validate(companyPayloadSchema), addCompany);
router.get('/companies', getAllCompanies);
router.get('/companies/:id', getCompanyById);
router.put('/companies/:id', authenticateToken, checkCompanyExist, validate(companyPayloadSchema), editCompanyById);
router.delete('/companies/:id', authenticateToken, deleteCompanyById);

export default router;
