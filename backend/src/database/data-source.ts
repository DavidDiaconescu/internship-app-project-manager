import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';

// Single source of truth for the DB connection. Used by:
// - the Nest app (TypeOrmModule.forRoot in database.module.ts)
// - the TypeORM CLI (npm run migration:run / migration:revert)
export const dataSourceOptions: DataSourceOptions = {
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: ['dist/**/*.entity.js'],
    migrations: ['dist/database/migrations/*.js'],
    synchronize: false,
};

export default new DataSource(dataSourceOptions);
