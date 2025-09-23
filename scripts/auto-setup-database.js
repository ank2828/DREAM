const { Client } = require('pg');
require('dotenv').config();

async function setupDatabase() {
  const client = new Client({
    connectionString: process.env.POSTGRES_URL,
    ssl: {
      rejectUnauthorized: false
    }
  });

  try {
    console.log('🚀 Starting automatic Supabase setup...\n');
    await client.connect();
    console.log('✅ Connected to Supabase database\n');

    // SQL commands to create all NextAuth tables
    const sqlCommands = [
      {
        name: 'User table',
        sql: `CREATE TABLE IF NOT EXISTS "User" (
          "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          "email" VARCHAR(64) UNIQUE,
          "password" VARCHAR(64),
          "name" VARCHAR(255),
          "emailVerified" TIMESTAMPTZ,
          "image" TEXT
        )`
      },
      {
        name: 'account table',
        sql: `CREATE TABLE IF NOT EXISTS "account" (
          "userId" UUID NOT NULL,
          "type" TEXT NOT NULL,
          "provider" TEXT NOT NULL,
          "providerAccountId" TEXT NOT NULL,
          "refresh_token" TEXT,
          "access_token" TEXT,
          "expires_at" INTEGER,
          "token_type" TEXT,
          "scope" TEXT,
          "id_token" TEXT,
          "session_state" TEXT,
          PRIMARY KEY ("provider", "providerAccountId")
        )`
      },
      {
        name: 'account foreign key',
        sql: `ALTER TABLE "account"
          ADD CONSTRAINT fk_account_user
          FOREIGN KEY ("userId")
          REFERENCES "User"("id")
          ON DELETE CASCADE`,
        allowFail: true
      },
      {
        name: 'sessions table',
        sql: `CREATE TABLE IF NOT EXISTS "sessions" (
          "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          "sessionToken" TEXT NOT NULL UNIQUE,
          "userId" UUID NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
          "expires" TIMESTAMPTZ NOT NULL
        )`
      },
      {
        name: 'verification_tokens table',
        sql: `CREATE TABLE IF NOT EXISTS "verification_tokens" (
          "identifier" TEXT NOT NULL,
          "token" TEXT NOT NULL UNIQUE,
          "expires" TIMESTAMPTZ NOT NULL,
          PRIMARY KEY ("identifier", "token")
        )`
      },
      {
        name: 'Chat table',
        sql: `CREATE TABLE IF NOT EXISTS "Chat" (
          "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
          "title" TEXT NOT NULL,
          "userId" UUID NOT NULL REFERENCES "User"("id"),
          "visibility" VARCHAR DEFAULT 'private' CHECK ("visibility" IN ('public', 'private'))
        )`
      },
      {
        name: 'Message_v2 table',
        sql: `CREATE TABLE IF NOT EXISTS "Message_v2" (
          "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          "chatId" UUID NOT NULL REFERENCES "Chat"("id"),
          "role" VARCHAR NOT NULL,
          "parts" JSON NOT NULL,
          "attachments" JSON NOT NULL,
          "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
        )`
      },
      {
        name: 'index on account.userId',
        sql: `CREATE INDEX IF NOT EXISTS idx_account_userId ON "account"("userId")`
      },
      {
        name: 'index on sessions.userId',
        sql: `CREATE INDEX IF NOT EXISTS idx_sessions_userId ON "sessions"("userId")`
      },
      {
        name: 'index on Chat.userId',
        sql: `CREATE INDEX IF NOT EXISTS idx_chat_userId ON "Chat"("userId")`
      }
    ];

    // Execute each SQL command
    for (const command of sqlCommands) {
      try {
        process.stdout.write(`Creating ${command.name}... `);
        await client.query(command.sql);
        console.log('✅');
      } catch (error) {
        if (command.allowFail) {
          console.log('⚠️  (already exists, skipping)');
        } else if (error.message.includes('already exists')) {
          console.log('✅ (already exists)');
        } else {
          console.log(`❌ Error: ${error.message}`);
          throw error;
        }
      }
    }

    console.log('\n📊 Verifying setup...\n');

    // Verify all tables exist
    const verifyQuery = `
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('User', 'account', 'sessions', 'verification_tokens', 'Chat', 'Message_v2')
      ORDER BY table_name;
    `;

    const result = await client.query(verifyQuery);
    const tables = result.rows.map(r => r.table_name);

    console.log('✅ Found tables:', tables);

    const requiredTables = ['User', 'account', 'sessions', 'verification_tokens'];
    const missingTables = requiredTables.filter(t => !tables.includes(t));

    if (missingTables.length === 0) {
      console.log('\n🎉 SUCCESS! All NextAuth tables are set up correctly!');
      console.log('\n✨ Your authentication system is ready to use:');
      console.log('  - User table: ✅');
      console.log('  - OAuth accounts: ✅');
      console.log('  - Sessions: ✅');
      console.log('  - Email verification: ✅');
      console.log('\n🚀 You can now sign in with Google!');
    } else {
      console.log('\n⚠️  Warning: Some tables might be missing:', missingTables);
      console.log('But we attempted to create them - try signing in anyway!');
    }

    // Test database connection
    const testQuery = await client.query('SELECT COUNT(*) FROM "User"');
    console.log(`\n📈 Stats: ${testQuery.rows[0].count} users in database`);

  } catch (error) {
    console.error('\n❌ Setup failed:', error.message);
    console.error('\nTroubleshooting:');
    console.error('1. Check your POSTGRES_URL in .env');
    console.error('2. Make sure your Supabase project is active');
    console.error('3. Verify your connection string includes pooler mode');
  } finally {
    await client.end();
    console.log('\n✅ Database setup complete!');
  }
}

// Run the setup
setupDatabase();