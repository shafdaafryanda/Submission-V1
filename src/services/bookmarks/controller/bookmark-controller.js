import InvariantError from '../../../exceptions/invariant-error.js';
import BookmarkRepositories from '../repositories/bookmark-repositories.js';
import response from '../../../utils/response.js';
import NotFoundError from '../../../exceptions/not-found-error.js';

export const addBookmark = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const { id: userId } = req.user;
    const bookmarkId = await BookmarkRepositories.addBookmark(userId, jobId);
    if (!bookmarkId) return next(new InvariantError('Gagal menambahkan bookmark'));
    return response(res, 201, 'Berhasil menambahkan bookmark', bookmarkId);
  } catch (error) {
    next(error);
  }
};

export const getAllUserBookmarks = async (req, res) => {
  const { id: userId } = req.user;
  const bookmarks = await BookmarkRepositories.getAllUserBookmarks(userId);
  response(res, 200, 'Berhasil menampilkan bookmarks', { bookmarks });
};

export const getBookmarkById = async (req, res, next) => {
  const { jobId, id: bookmarkId } = req.params;
  const bookmark = await BookmarkRepositories.getBookmarkById(bookmarkId, jobId);
  if (!bookmark) return next(new NotFoundError('Bookmark tidak ditemukan'));
  return response(res, 200, 'Bookmark berhasil ditampilkan', bookmark);
};

export const deleteBookmarkById = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const { id: userId } = req.user;
    const bookmarkId = await BookmarkRepositories.deleteBookmarkById(jobId, userId);
    if (!bookmarkId) return next(new NotFoundError('Bookmark tidak ditemukan'));
    response(res, 200, 'Bookmark berhasil dihapus', { id: bookmarkId });
  } catch (error) {
    next(error);
  }
};
