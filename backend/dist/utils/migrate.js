"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("./database");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const runMigrations = async () => {
    try {
        console.log('🚀 Starting database migrations...');
        await (0, database_1.query)(`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        filename VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
        const executedMigrations = await (0, database_1.query)('SELECT filename FROM migrations ORDER BY id');
        const executedFiles = executedMigrations.rows.map((row) => row.filename);
        const migrationsDir = path_1.default.join(__dirname, '../../migrations');
        const migrationFiles = fs_1.default.readdirSync(migrationsDir)
            .filter(file => file.endsWith('.sql'))
            .sort();
        for (const file of migrationFiles) {
            if (!executedFiles.includes(file)) {
                console.log(`📄 Executing migration: ${file}`);
                const migrationPath = path_1.default.join(migrationsDir, file);
                const migrationSQL = fs_1.default.readFileSync(migrationPath, 'utf8');
                await (0, database_1.query)(migrationSQL);
                await (0, database_1.query)('INSERT INTO migrations (filename) VALUES ($1)', [file]);
                console.log(`✅ Migration completed: ${file}`);
            }
            else {
                console.log(`⏭️  Migration already executed: ${file}`);
            }
        }
        console.log('🎉 All migrations completed successfully!');
    }
    catch (error) {
        console.error('❌ Migration failed:', error);
        throw error;
    }
    finally {
        await (0, database_1.closePool)();
    }
};
if (require.main === module) {
    runMigrations().catch(console.error);
}
exports.default = runMigrations;
//# sourceMappingURL=migrate.js.map