import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import response from '../../../utils/response.js';
import CompaniesRepositories from '../repositories/companies-repositories.js';

export const getAllCompanies = async (req, res) => {
  const companies = await CompaniesRepositories.getAllCompanies();
  return response(res, 200, 'Perusahaan sukses ditampilkan', { companies });
};

export const getCompanyById = async (req, res, next) => {
  const { id } = req.params;
  const company = await CompaniesRepositories.getCompanyById(id);
  if (!company) return next(new NotFoundError('Perusahaan tidak ditemukan'));
  return response(res, 200, 'Perusahaan berhasil ditampilkan', company);
};

export const addCompany = async (req, res, next) => {
  const { name, location, description } = req.validated;
  const company = await CompaniesRepositories.addCompany({ name, location, description });
  if (!company) return next(new InvariantError('Perusahaan gagal di tambahkan'));
  return response(res, 201, 'Perusahaan berhasil ditambahkan', company);
};

export const checkCompanyExist = async (req, res, next) => {
  const { id } = req.params;
  const company = await CompaniesRepositories.getCompanyById(id);
  if (!company) return next(new NotFoundError('Perusahaan tidak ditemukan'));
  next();
};

export const editCompanyById = async (req, res, next) => {
  const { id } = req.params;
  const { name, location, description } = req.validated;
  const company = await CompaniesRepositories.editCompanyById(id, name, location, description);
  if (!company) return next(new NotFoundError('Perusahaan tidak ditemukan'));
  return response(res, 200, 'Perusahaan berhail diperbarui');
};

export const deleteCompanyById = async (req, res, next) => {
  const { id } = req.params;
  const deleteCompany = await CompaniesRepositories.deleteCompanyById(id);
  if (!deleteCompany) return next(new NotFoundError('Perusahaan tidak ditemukan'));
  return response(res, 200, 'Perusahaan berhasil dihapus');
};
