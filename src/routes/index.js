import { Router } from 'express';
import users from '../services/users/routes/index.js';
import authentications from '../services/authentication/routes/index.js';
import companies from '../services/companies/routes/index.js';
import categories from '../services/categories/routes/index.js';
import jobs from '../services/jobs/routes/index.js';
import applications from '../services/applications/routes/index.js';
import { router1 as bookmark1, router2 as bookmark2 } from '../services/bookmarks/routes/index.js';
import profile from '../services/profile/routes/index.js';

const router = Router();

router.use('/', users);
router.use('/', authentications);
router.use('/', companies);
router.use('/', categories);
router.use('/jobs', bookmark1);
router.use('/', jobs);
router.use('/', applications);
router.use('/', bookmark2);
router.use('/', profile);

export default router;
