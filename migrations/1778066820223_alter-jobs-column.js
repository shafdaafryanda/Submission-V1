/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.alterColumn('jobs', 'location_city', { notNull: false });
  pgm.alterColumn('jobs', 'salary_min', { notNull: false });
  pgm.alterColumn('jobs', 'salary_max', { notNull: false });
  pgm.alterColumn('jobs', 'is_salary_visible', { notNull: false });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.alterColumn('jobs', 'location_city', { notNull: true });
  pgm.alterColumn('jobs', 'salary_min', { notNull: true });
  pgm.alterColumn('jobs', 'salary_max', { notNull: true });
  pgm.alterColumn('jobs', 'is_salary_visible', { notNull: true });
};
