import { Router } from 'express';
import authenticateToken from '../../../middlewares/auth.js';
import { validate } from '../../../middlewares/validate.js';
import categoryPayloadSchema from '../validator/schema.js';
import { addCategory, deleteCategoryById, editCategoryById, getAllCategories, getCategoryById } from '../controller/categories-controller.js';

const router = Router();

router.post('/categories', authenticateToken, validate(categoryPayloadSchema), addCategory);
router.get('/categories', getAllCategories);
router.get('/categories/:id', getCategoryById);
router.put('/categories/:id', authenticateToken, validate(categoryPayloadSchema), editCategoryById);
router.delete('/categories/:id', authenticateToken, deleteCategoryById);

export default router;
