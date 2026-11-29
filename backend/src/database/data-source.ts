import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import { requiredEnv, requiredNumberEnv } from '../common/config/env.js';

// Single source of truth for the DB connection. Used by:
// - the Nest app (TypeOrmModule.forRoot in database.module.ts)
// - the TypeORM CLI (npm run migration:run / migration:revert)
export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: requiredEnv('DB_HOST'),
  port: requiredNumberEnv('DB_PORT'),
  username: requiredEnv('DB_USERNAME'),
  password: requiredEnv('DB_PASSWORD'),
  database: requiredEnv('DB_NAME'),
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/database/migrations/*.js'],
  synchronize: false,
};

export default new DataSource(dataSourceOptions);
