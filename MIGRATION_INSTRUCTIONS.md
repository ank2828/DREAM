# 🚨 IMPORTANT: Database Migration Required

Your authentication is failing because the required NextAuth tables don't exist in your database.

## Current Status
✅ Database connection works
❌ Missing table: `User`
❌ Missing table: `account`
❌ Missing table: `verification_tokens`
⚠️  Table `sessions` exists but may have wrong structure

## How to Fix

### Step 1: Go to Supabase SQL Editor
1. Open https://supabase.com/dashboard
2. Select your project
3. Click on "SQL Editor" in the left sidebar

### Step 2: Run This SQL
Copy and paste this entire SQL script:

```sql
-- Create User table with NextAuth fields
CREATE TABLE IF NOT EXISTS "User" (
    "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    "email" VARCHAR(64) UNIQUE,
    "password" VARCHAR(64),
    "name" VARCHAR(255),
    "emailVerified" TIMESTAMPTZ,
    "image" TEXT
);

-- Create account table for OAuth providers
CREATE TABLE IF NOT EXISTS "account" (
    "userId" UUID NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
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
);

-- Drop existing sessions if it has wrong structure
DROP TABLE IF EXISTS "sessions" CASCADE;

-- Create sessions table with correct structure
CREATE TABLE "sessions" (
    "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    "sessionToken" TEXT NOT NULL UNIQUE,
    "userId" UUID NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "expires" TIMESTAMPTZ NOT NULL
);

-- Create verification tokens table
CREATE TABLE IF NOT EXISTS "verification_tokens" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL UNIQUE,
    "expires" TIMESTAMPTZ NOT NULL,
    PRIMARY KEY ("identifier", "token")
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_account_userId ON "account"("userId");
CREATE INDEX IF NOT EXISTS idx_sessions_userId ON "sessions"("userId");
```

### Step 3: Verify
After running the SQL, click "Run" and you should see:
- "Success. No rows returned"

### Step 4: Test Authentication
1. Go back to your app
2. Click "Sign In"
3. Complete Google OAuth
4. You should now be logged in!

## Alternative: Using Supabase CLI
If you prefer command line:

```bash
# Save the SQL above to a file
cat > fix-auth.sql << 'EOF'
[paste the SQL here]
EOF

# Run with psql
psql "postgresql://postgres.deinxgnieuyheypwsgnw:VCvzvLWq0UHpwqPO@aws-1-us-east-2.pooler.supabase.com:5432/postgres" -f fix-auth.sql
```

## Troubleshooting
- If you get "permission denied", ensure your Supabase project is active
- If tables already exist partially, drop them first with `DROP TABLE "tablename" CASCADE;`
- Check your POSTGRES_URL includes the pooler endpoint

## Need Help?
The diagnostic script shows your database IS connected, just missing the tables.
Run the SQL above in Supabase SQL Editor to fix it!