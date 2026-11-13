import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';

// Reads a required environment variable and fails fast with a clear message if it's missing.
function required(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error(`Missing env var ${name}`);
    return value;
}

// Same as required(), but also checks that the value is a valid number.
function requiredNumber(name: string): number {
    const value = Number(required(name));
    if (Number.isNaN(value)) throw new Error(`Env var ${name} must be a number`);
    return value;
}

// Single source of truth for the DB connection. Used by:
// - the Nest app (TypeOrmModule.forRoot in database.module.ts)
// - the TypeORM CLI (npm run migration:run / migration:revert)
export const dataSourceOptions: DataSourceOptions = {
    type: 'postgres',
    host: required('DB_HOST'),
    port: requiredNumber('DB_PORT'),
    username: required('DB_USERNAME'),
    password: required('DB_PASSWORD'),
    database: required('DB_NAME'),
    entities: ['dist/**/*.entity.js'],
    migrations: ['dist/database/migrations/*.js'],
    synchronize: false,
};

export default new DataSource(dataSourceOptions);