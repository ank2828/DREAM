const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function runMigration() {
  const client = new Client({
    connectionString: process.env.POSTGRES_URL,
    ssl: {
      rejectUnauthorized: false
    }
  });

  try {
    console.log('🔍 Connecting to database...');
    await client.connect();
    console.log('✅ Connected to database!\n');

    // Read the migration file
    const migrationPath = path.join(__dirname, '..', 'lib', 'db', 'migrate.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8');

    console.log('🚀 Running migration...\n');

    // Split the migration into individual statements
    const statements = migrationSQL
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    for (const statement of statements) {
      if (statement.trim()) {
        try {
          console.log(`Executing: ${statement.substring(0, 50)}...`);
          await client.query(statement);
          console.log('✅ Success\n');
        } catch (error) {
          console.log(`⚠️  Warning: ${error.message}\n`);
          // Continue with other statements even if one fails
        }
      }
    }

    console.log('🎉 Migration completed!\n');

    // Verify tables were created
    console.log('📊 Verifying tables:');
    const tablesQuery = `
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('User', 'account', 'sessions', 'verification_tokens')
      ORDER BY table_name;
    `;
    const tablesResult = await client.query(tablesQuery);
    console.log('Created tables:', tablesResult.rows.map(r => r.table_name));

  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    console.error('\n💡 You may need to run the migration manually in Supabase SQL Editor.');
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed.');
  }
}

runMigration();