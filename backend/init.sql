-- Initialize AdBuz Database
-- This script runs when the PostgreSQL container starts for the first time

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create database if it doesn't exist (this is handled by POSTGRES_DB env var)
-- But we can create additional databases or schemas here if needed

-- Create a read-only user for analytics
CREATE USER adbuz_readonly WITH PASSWORD 'readonly_password';
GRANT CONNECT ON DATABASE adbuz TO adbuz_readonly;
GRANT USAGE ON SCHEMA public TO adbuz_readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO adbuz_readonly;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO adbuz_readonly;

-- Create indexes for better performance (these will be created by TypeORM migrations)
-- But we can add some initial indexes here

-- Set timezone
SET timezone = 'Asia/Kolkata';

-- Log initialization
DO $$
BEGIN
    RAISE NOTICE 'AdBuz database initialized successfully!';
END $$;
