import { Pool } from 'pg';
import { nanoid } from 'nanoid';

class BookmarkRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async addBookmark(userId, jobId) {
    const id = nanoid(16);
    const query = {
      text: 'INSERT INTO bookmarks VALUES ($1, $2, $3) RETURNING id',
      values: [id, userId, jobId]
    };
    const bookmarkId = await this.pool.query(query);
    return bookmarkId.rows[0];
  }

  async getAllUserBookmarks(userId) {
    const query = {
      text: 'SELECT * FROM bookmarks WHERE user_id = $1',
      values: [userId]
    };
    const bookmarks = await this.pool.query(query);
    return bookmarks.rows;
  }

  async getBookmarkById(bookmarkId, jobId) {
    const query = {
      text: 'SELECT * FROM bookmarks WHERE id = $1 AND job_id = $2',
      values: [bookmarkId, jobId],
    };
    const bookmark = await this.pool.query(query);
    return bookmark.rows[0];
  }

  async deleteBookmarkById(jobId, userId) {
    const query = {
      text: 'DELETE FROM bookmarks WHERE job_id = $1 AND user_id = $2 RETURNING id',
      values: [jobId, userId],
    };
    const bookmarkId = await this.pool.query(query);
    return bookmarkId.rows[0];
  }
}

export default new BookmarkRepositories();
