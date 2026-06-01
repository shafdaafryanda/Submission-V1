import { Router } from 'express';
import { addBookmark, getAllUserBookmarks, getBookmarkById, deleteBookmarkById } from '../controller/bookmark-controller.js';
import authenticateToken from '../../../middlewares/auth.js';

const router1 = Router();
const router2 = Router();

// dipasang di /jobs (lihat routes/index.js: router.use('/jobs', bookmark1))
router1.post('/:jobId/bookmark', authenticateToken, addBookmark);
router1.get('/:jobId/bookmark/:id', authenticateToken, getBookmarkById);
router1.delete('/:jobId/bookmark', authenticateToken, deleteBookmarkById);

// dipasang di / (lihat routes/index.js: router.use('/', bookmark2))
router2.get('/bookmarks', authenticateToken, getAllUserBookmarks);

export { router1, router2 };
