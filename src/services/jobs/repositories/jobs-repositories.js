/* eslint-disable camelcase */
import { Pool } from 'pg';
import { nanoid } from 'nanoid';

class JobsRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async addJob(company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status) {
    const id = nanoid(16);
    const query = {
      text: 'INSERT INTO jobs VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING id',
      values: [id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status]
    };
    const jobId = await this.pool.query(query);
    return jobId.rows[0];
  }

  async getAllJobs(title, companyName) {
    let query = `
      SELECT jobs.*, companies.name AS company_name FROM jobs LEFT JOIN companies ON jobs.company_id = companies.id WHERE 1=1
    `;
    const values = [];
    let paramIndex = 1;

    if (title) {
      query += ` AND jobs.title ILIKE $${paramIndex}`;
      values.push(`%${title}%`);
      paramIndex++;
    }
    if (companyName) {
      query += ` AND companies.name ILIKE $${paramIndex}`;
      values.push(`%${companyName}%`);
    }

    const jobs = await this.pool.query(query, values);
    return jobs.rows;
  }

  async getAllJobsByCompanyId(companyId) {
    const query = {
      text: 'SELECT * FROM jobs WHERE company_id = $1',
      values: [companyId],
    };
    const jobs = await this.pool.query(query);
    return jobs.rows;
  }

  async getAllJobsByCategoryId(categoryId) {
    const query = {
      text: 'SELECT * FROM jobs WHERE category_id = $1',
      values: [categoryId],
    };
    const jobs = await this.pool.query(query);
    return jobs.rows;
  }

  async getJobById(jobId) {
    const query = {
      text: 'SELECT * FROM jobs WHERE id = $1',
      values: [jobId],
    };
    const job = await this.pool.query(query);
    return job.rows[0];
  }

  async editJobById(jobId, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status) {
    const query = {
      text: 'UPDATE jobs SET company_id = $1, category_id = $2, title = $3, description = $4, job_type = $5, experience_level = $6, location_type = $7, location_city = $8, salary_min = $9, salary_max = $10, is_salary_visible = $11, status = $12 WHERE id = $13 RETURNING id',
      values: [company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status, jobId],
    };
    const job = await this.pool.query(query);
    return job.rows[0];
  }

  async deleteJobById(jobId) {
    const query = {
      text: 'DELETE FROM jobs WHERE id = $1 RETURNING id',
      values: [jobId],
    };
    const result = await this.pool.query(query);
    return result.rows[0];
  }
}

export default new JobsRepositories();
