import response from '../../../utils/response.js';
import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import UserRepositories from '../repositories/user-repositories.js';

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.validated;
    const user = await UserRepositories.createUser({ name, email, password, role });

    if (!user) {
      return next(new InvariantError('User gagal ditambahkan'));
    }

    return response(res, 201, 'User berhasil ditambahkan', { id: user.id });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await UserRepositories.getUserById(id);

    if (!user) {
      return next(new NotFoundError('User tidak ditemukan'));
    }

    return response(res, 200, 'User berhasil ditampilkan', user);
  } catch (error) {
    next(error);
  }
};
