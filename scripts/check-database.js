const { Client } = require('pg');
require('dotenv').config();

async function checkDatabase() {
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

    // Check what tables exist
    console.log('📊 Checking existing tables:');
    const tablesQuery = `
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `;
    const tablesResult = await client.query(tablesQuery);
    console.log('Found tables:', tablesResult.rows.map(r => r.table_name));
    console.log();

    // Check User table structure
    console.log('👤 Checking User table structure:');
    const userColumnsQuery = `
      SELECT column_name, data_type, is_nullable, character_maximum_length
      FROM information_schema.columns
      WHERE table_name = 'User'
      ORDER BY ordinal_position;
    `;
    const userColumns = await client.query(userColumnsQuery);
    if (userColumns.rows.length > 0) {
      console.log('User table columns:');
      userColumns.rows.forEach(col => {
        console.log(`  - ${col.column_name}: ${col.data_type} ${col.is_nullable === 'NO' ? 'NOT NULL' : 'NULL'}`);
      });
    } else {
      console.log('❌ User table not found!');
    }
    console.log();

    // Check account table structure
    console.log('🔐 Checking account table structure:');
    const accountColumnsQuery = `
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'account'
      ORDER BY ordinal_position;
    `;
    const accountColumns = await client.query(accountColumnsQuery);
    if (accountColumns.rows.length > 0) {
      console.log('account table columns:');
      accountColumns.rows.forEach(col => {
        console.log(`  - ${col.column_name}: ${col.data_type} ${col.is_nullable === 'NO' ? 'NOT NULL' : 'NULL'}`);
      });
    } else {
      console.log('❌ account table not found!');
    }
    console.log();

    // Check sessions table
    console.log('🔑 Checking sessions table:');
    const sessionsQuery = `
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_name = 'sessions'
      ORDER BY ordinal_position;
    `;
    const sessionsColumns = await client.query(sessionsQuery);
    if (sessionsColumns.rows.length > 0) {
      console.log('✅ sessions table exists with', sessionsColumns.rows.length, 'columns');
    } else {
      console.log('❌ sessions table not found!');
    }

    // Check verification_tokens table
    console.log('📧 Checking verification_tokens table:');
    const tokensQuery = `
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_name = 'verification_tokens'
      ORDER BY ordinal_position;
    `;
    const tokensColumns = await client.query(tokensQuery);
    if (tokensColumns.rows.length > 0) {
      console.log('✅ verification_tokens table exists with', tokensColumns.rows.length, 'columns');
    } else {
      console.log('❌ verification_tokens table not found!');
    }
    console.log();

    // Check required NextAuth tables
    const requiredTables = ['User', 'account', 'sessions', 'verification_tokens'];
    const existingTables = tablesResult.rows.map(r => r.table_name);
    const missingTables = requiredTables.filter(t => !existingTables.includes(t));

    if (missingTables.length > 0) {
      console.log('⚠️  Missing required tables:', missingTables);
      console.log('\n📝 To fix this, run the SQL migration file at:');
      console.log('   lib/db/migrate.sql');
      console.log('\nYou can run it in Supabase SQL Editor or using psql.');
    } else {
      console.log('✅ All required NextAuth tables exist!');
    }

    // Test a simple query
    console.log('\n🧪 Testing database query:');
    const testQuery = await client.query('SELECT NOW() as current_time');
    console.log('✅ Database query successful! Current time:', testQuery.rows[0].current_time);

  } catch (error) {
    console.error('❌ Database check failed:', error.message);
    console.error('\n💡 Troubleshooting tips:');
    console.error('1. Check your POSTGRES_URL in .env');
    console.error('2. Ensure your Supabase project is active');
    console.error('3. Verify network connectivity');
    console.error('4. Check if connection pooling is enabled in Supabase');
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed.');
  }
}

checkDatabase();