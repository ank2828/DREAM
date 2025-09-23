-- Create User table if not exists
CREATE TABLE IF NOT EXISTS "User" (
    "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    "email" VARCHAR(64) UNIQUE,
    "password" VARCHAR(64),
    "name" VARCHAR(255),
    "emailVerified" TIMESTAMPTZ,
    "image" TEXT
);

-- Create account table if not exists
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

-- Create sessions table for NextAuth
CREATE TABLE IF NOT EXISTS "sessions" (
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

-- Create Chat table if not exists
CREATE TABLE IF NOT EXISTS "Chat" (
    "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "title" TEXT NOT NULL,
    "userId" UUID NOT NULL REFERENCES "User"("id"),
    "visibility" VARCHAR DEFAULT 'private' CHECK ("visibility" IN ('public', 'private'))
);

-- Create Message_v2 table if not exists
CREATE TABLE IF NOT EXISTS "Message_v2" (
    "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    "chatId" UUID NOT NULL REFERENCES "Chat"("id"),
    "role" VARCHAR NOT NULL,
    "parts" JSON NOT NULL,
    "attachments" JSON NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create Vote_v2 table if not exists
CREATE TABLE IF NOT EXISTS "Vote_v2" (
    "chatId" UUID NOT NULL REFERENCES "Chat"("id"),
    "messageId" UUID NOT NULL REFERENCES "Message_v2"("id"),
    "isUpvoted" BOOLEAN NOT NULL,
    PRIMARY KEY ("chatId", "messageId")
);

-- Create Document table if not exists
CREATE TABLE IF NOT EXISTS "Document" (
    "id" UUID DEFAULT gen_random_uuid() NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "title" TEXT NOT NULL,
    "content" TEXT,
    "text" VARCHAR DEFAULT 'text' CHECK ("text" IN ('text', 'code', 'image', 'sheet')),
    "userId" UUID NOT NULL REFERENCES "User"("id"),
    PRIMARY KEY ("id", "createdAt")
);

-- Create Suggestion table if not exists
CREATE TABLE IF NOT EXISTS "Suggestion" (
    "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    "documentId" UUID NOT NULL,
    "documentCreatedAt" TIMESTAMP NOT NULL,
    "originalText" TEXT NOT NULL,
    "suggestedText" TEXT NOT NULL,
    "description" TEXT,
    "isResolved" BOOLEAN NOT NULL DEFAULT FALSE,
    "userId" UUID NOT NULL REFERENCES "User"("id"),
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    FOREIGN KEY ("documentId", "documentCreatedAt") REFERENCES "Document"("id", "createdAt")
);

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_account_userId ON "account"("userId");
CREATE INDEX IF NOT EXISTS idx_sessions_userId ON "sessions"("userId");
CREATE INDEX IF NOT EXISTS idx_chat_userId ON "Chat"("userId");
CREATE INDEX IF NOT EXISTS idx_message_chatId ON "Message_v2"("chatId");