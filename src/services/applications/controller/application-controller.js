/* eslint-disable camelcase */
import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import response from '../../../utils/response.js';
import ApplicationRepositories from '../repositories/application-repositories.js';

export const addApplication = async (req, res, next) => {
  try {
    const { user_id, job_id, status } = req.validated;
    const appId = await ApplicationRepositories.addApplication(user_id, job_id, status);
    if (!appId) return next(new InvariantError('Lamaran gagal ditambahkan'));
    return response(res, 201, 'Lamaran berhasil ditambahkan', appId);
  } catch (error) {
    next(error);
  }
};

export const getAllApplications = async (req, res) => {
  const applications = await ApplicationRepositories.getAllApplications();
  return response(res, 200, 'Lamaran berhasil ditampilkan', { applications });
};

export const getApplicationById = async (req, res, next) => {
  const { id } = req.params;
  const application = await ApplicationRepositories.getApplicationById(id);
  if (!application) return next(new NotFoundError('Lamaran tidak ditemukan'));
  return response(res, 200, 'Lamaran berhasil ditampilkan', application);
};

export const getApplicationsByUserId = async (req, res) => {
  const { userId } = req.params;
  const applications = await ApplicationRepositories.getApplicationsByUserId(userId);
  return response(res, 200, 'Lamaran berhasil ditampilkan', { applications });
};

export const getApplicationsByJobId = async (req, res) => {
  const { jobId } = req.params;
  const applications = await ApplicationRepositories.getApplicationsByJobId(jobId);
  return response(res, 200, 'Lamaran berhasil ditampilkan', { applications });
};

export const editApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const oldAppData = await ApplicationRepositories.getApplicationById(id);
    if (!oldAppData) return next(new NotFoundError('Lamaran tidak ditemukan'));

    const { user_id, job_id, status } = { ...oldAppData, ...req.validated };
    const appId = await ApplicationRepositories.editApplicationById(id, user_id, job_id, status);
    if (!appId) return next(new InvariantError('Lamaran gagal di-update'));

    return response(res, 200, 'Lamaran berhasil di-update', appId);
  } catch (error) {
    next(error);
  }
};

export const deleteApplicationById = async (req, res, next) => {
  const { id } = req.params;
  const appId = await ApplicationRepositories.deleteApplicationById(id);
  if (!appId) return next(new NotFoundError('Lamaran gagal dihapus'));
  return response(res, 200, 'Lamaran berhasil dihapus', appId);
};
