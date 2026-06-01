import UserRepositories from '../../users/repositories/user-repositories.js';
import response from '../../../utils/response.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import ApplicationRepositories from '../../applications/repositories/application-repositories.js';
import BookmarkRepositories from '../../bookmarks/repositories/bookmark-repositories.js';

export const getProfile = async (req, res, next) => {
  const { id } = req.user;
  const profile = await UserRepositories.getUserById(id);
  if (!profile) return next(new NotFoundError('Profil tidak ditemukan'));
  return response(res, 200, 'Profil berhasil ditampilkan', profile);
};

export const getProfileApplications = async (req, res) => {
  const { id } = req.user;
  const applications = await ApplicationRepositories.getApplicationsByUserId(id);
  return response(res, 200, 'Lamaran berhasil ditampilkan', { applications });
};

export const getProfileBookmarks = async (req, res) => {
  const { id } = req.user;
  const bookmarks = await BookmarkRepositories.getAllUserBookmarks(id);
  return response(res, 200, 'Lamaran berhasil ditampilkan', { bookmarks });
};
