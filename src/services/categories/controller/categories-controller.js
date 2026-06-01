import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import response from '../../../utils/response.js';
import CategoriesRepositories from '../repositories/categories-repositories.js';

export const addCategory = async (req, res, next) => {
  const { name } = req.validated;
  const categoryId = await CategoriesRepositories.addCategory(name);
  if (!categoryId) return next(new InvariantError('Gagal menambahkan kategori'));
  return response(res, 201, 'Berhasil menambahkan kategori', categoryId);
};

export const getAllCategories = async (req, res) => {
  const categories = await CategoriesRepositories.getAllCategories();
  return response(res, 200, 'Kategori berhasil ditampilkan', { categories });
};

export const getCategoryById = async (req, res, next) => {
  const { id } = req.params;
  const category = await CategoriesRepositories.getCategoryById(id);
  if (!category) return next(new NotFoundError('Kategori tidak ditemukan'));
  return response(res, 200, 'Kategori berhasil ditampilkan', category);
};

export const editCategoryById = async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.validated;
  const categoryId = await CategoriesRepositories.editCategoryById(id, name);
  if (!categoryId) return next(new NotFoundError('Kategori tidak ditemukan'));
  return response(res, 200, 'Kategori berhasil diedit', categoryId);
};

export const deleteCategoryById = async (req, res, next) => {
  const { id } = req.params;
  const result = await CategoriesRepositories.deleteCategoryById(id);
  if (!result) return next(new NotFoundError('Kategori tidak ditemukan'));
  return response(res, 200, 'Kategori berhasil dihapus', result);
};
