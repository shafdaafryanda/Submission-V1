/* eslint-disable camelcase */
import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import response from '../../../utils/response.js';
import JobsRepositories from '../repositories/jobs-repositories.js';

export const addJob = async (req, res, next) => {
  try {
    const { company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status } = req.validated;

    const jobId = await JobsRepositories.addJob(company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status);

    if (!jobId) return next(new InvariantError('Pekerjaan gagal ditambahkan'));

    return response(res, 201, 'Pekerjaan berhasil ditambahkan', jobId);
  } catch (error) {
    next(error);
  }
};

export const getAllJobs = async (req, res) => {
  const { title } = req.query;
  const companyName = req.query['company-name'];
  const jobs = await JobsRepositories.getAllJobs(title || null, companyName || null);
  return response(res, 200, 'Pekerjaan berhasil ditampilkan', { jobs });
};

export const getAllJobsByCompanyId = async (req, res) => {
  const { companyId } = req.params;
  const jobs = await JobsRepositories.getAllJobsByCompanyId(companyId);
  return response(res, 200, 'Pekerjaan berhasil ditampilkan', { jobs });
};

export const getAllJobsByCategoryId = async (req, res) => {
  const { categoryId } = req.params;
  const jobs = await JobsRepositories.getAllJobsByCategoryId(categoryId);
  return response(res, 200, 'Pekerjaan berhasil ditampilkan', { jobs });
};

export const getJobById = async (req, res, next) => {
  const { id } = req.params;
  const job = await JobsRepositories.getJobById(id);
  if (!job) return next(new NotFoundError('Pekerjaan tidak ditemukan'));
  return response(res, 200, 'Pekerjaan berhasil ditampilkan', job);
};

export const editJobById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const oldJobData = await JobsRepositories.getJobById(id);
    if (!oldJobData) return next(new NotFoundError('Pekerjaan tidak ditemukan'));

    const { company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status } = { ...oldJobData, ...req.validated };

    const jobId = await JobsRepositories.editJobById(id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status);

    if (!jobId) return next(new NotFoundError('Pekerjaan tidak ditemukan'));

    return response(res, 200, 'Pekerjaan berhasil diedit', jobId);
  } catch (error) {
    next(error);
  }
};

export const deleteJobById = async (req, res, next) => {
  const { id } = req.params;
  const result = await JobsRepositories.deleteJobById(id);
  if (!result) return next(new NotFoundError('Pekerjaan tidak ditemukan'));
  return response(res, 200, 'Pekerjaan berhasil dihapus', result);
};
