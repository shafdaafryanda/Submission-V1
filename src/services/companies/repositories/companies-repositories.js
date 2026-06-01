import { nanoid } from 'nanoid';
import { Pool } from 'pg';

class CompaniesRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async addCompany({ name, location, description }) {
    const id = nanoid(16);
    const query = {
      text: 'INSERT INTO companies VALUES ($1, $2, $3, $4) RETURNING id',
      values: [id, name, location, description],
    };
    const result = await this.pool.query(query);
    return result.rows[0];
  }

  async getAllCompanies() {
    const result = await this.pool.query('SELECT * FROM companies');
    return result.rows;
  }

  async getCompanyById(id) {
    const query = {
      text: 'SELECT * FROM companies WHERE id = $1',
      values: [id],
    };
    const result = await this.pool.query(query);
    return result.rows[0];
  }

  async editCompanyById(id, name, location, description) {
    const query = {
      text: 'UPDATE companies SET name = $1, location = $2, description = $3 WHERE id = $4 RETURNING id',
      values: [name, location, description, id],
    };
    const result = await this.pool.query(query);
    return result.rows[0];
  }

  async deleteCompanyById(id) {
    const query = {
      text: 'DELETE FROM companies WHERE id = $1 RETURNING id',
      values: [id],
    };
    const result = await this.pool.query(query);
    return result.rows[0];
  }
}

export default new CompaniesRepositories();
