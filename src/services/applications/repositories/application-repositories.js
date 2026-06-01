/* eslint-disable camelcase */
import { Pool } from 'pg';
import { nanoid } from 'nanoid';

class ApplicationRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async addApplication(user_id, job_id, status) {
    const id = nanoid(16);
    const query = {
      text: 'INSERT INTO applications VALUES ($1, $2, $3, $4) RETURNING id',
      values: [id, user_id, job_id, status],
    };
    const appId = await this.pool.query(query);
    return appId.rows[0];
  }

  async getAllApplications() {
    const applications = await this.pool.query('SELECT * FROM applications');
    return applications.rows;
  }

  async getApplicationById(id) {
    const query = {
      text: 'SELECT * FROM applications WHERE id = $1',
      values: [id],
    };
    const application = await this.pool.query(query);
    return application.rows[0];
  }

  async getApplicationsByUserId(userId) {
    const query = {
      text: 'SELECT * FROM applications WHERE user_id = $1',
      values: [userId],
    };
    const applications = await this.pool.query(query);
    return applications.rows;
  }

  async getApplicationsByJobId(jobId) {
    const query = {
      text: 'SELECT * FROM applications WHERE job_id = $1',
      values: [jobId],
    };
    const applications = await this.pool.query(query);
    return applications.rows;
  }

  async editApplicationById(id, userId, jobId, status) {
    const query = {
      text: 'UPDATE applications SET user_id = $1, job_id = $2, status = $3 WHERE id = $4 RETURNING id',
      values: [userId, jobId, status, id],
    };
    const appId = await this.pool.query(query);
    return appId.rows[0];
  }

  async deleteApplicationById(id) {
    const query = {
      text: 'DELETE FROM applications WHERE id = $1 RETURNING id',
      values: [id],
    };
    const appId = await this.pool.query(query);
    return appId.rows[0];
  }
}

export default new ApplicationRepositories();
