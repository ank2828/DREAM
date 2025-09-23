'use client';

import type { Attachment, UIMessage } from 'ai';
import { useChat } from '@ai-sdk/react';
import { useState } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import { ChatHeader } from '@/components/chat-header';
import type { Vote } from '@/lib/db/schema';
import { fetcher, generateUUID } from '@/lib/utils';
import { Artifact } from './artifact';
import { MultimodalInput } from './multimodal-input';
import { Messages } from './messages';
import { VisibilityType } from './visibility-selector';
import { useArtifactSelector } from '@/hooks/use-artifact';
import { toast } from 'sonner';
import Link from 'next/link';
import { useEffectiveSession } from '@/hooks/use-effective-session';
import { Button } from '@/components/ui/button';

export function Chat({
  id,
  initialMessages,
  selectedChatModel,
  selectedVisibilityType,
  isReadonly,
  hasAPIKeys,
}: {
  id: string;
  initialMessages: Array<UIMessage>;
  selectedChatModel: string;
  selectedVisibilityType: VisibilityType;
  isReadonly: boolean;
  hasAPIKeys?: boolean;
}) {
  const { mutate } = useSWRConfig();
  const { data: session } = useEffectiveSession();
  const isSignedIn = !!session?.user;

  const {
    messages,
    setMessages,
    handleSubmit,
    input,
    setInput,
    append,
    status,
    stop,
    reload,
  } = useChat({
    id,
    body: { id, selectedChatModel: selectedChatModel },
    initialMessages,
    experimental_throttle: 100,
    sendExtraMessageFields: true,
    generateId: generateUUID,
    onFinish: () => {
      mutate('/api/history');
    },
    onError: (error) => {
      // Check if error is a 401 unauthorized due to authentication
      if (error instanceof Error && error.message.includes('401')) {
        // This error is likely from the submitForm auth check, so we don't need to show an error
        return;
      }
      toast.error('An error occurred, please try again!');
    },
  });

  const { data: votes } = useSWR<Array<Vote>>(
    messages.length >= 2 ? `/api/vote?chatId=${id}` : null,
    fetcher,
  );

  const [attachments, setAttachments] = useState<Array<Attachment>>([]);
  const isArtifactVisible = useArtifactSelector((state) => state.isVisible);

  // Show error if no API keys are configured
  if (hasAPIKeys === false) {
    return (
      <div className="flex flex-col items-center justify-center min-h-dvh bg-background px-4">
        <div className="max-w-2xl w-full space-y-6 text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 dark:bg-red-900/20 dark:border-red-800">
            <h2 className="text-xl font-semibold text-red-800 dark:text-red-200 mb-3">
              Missing AI API Keys
            </h2>
            <p className="text-red-700 dark:text-red-300 mb-4">
              Oops, the chat app requires at least one of these environment variables to be set:
            </p>
            <ul className="text-left space-y-2 mb-4">
              <li className="text-red-600 dark:text-red-400">
                <code className="bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded text-sm">OPENAI_API_KEY</code> - For OpenAI models
              </li>
              <li className="text-red-600 dark:text-red-400">
                <code className="bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded text-sm">ANTHROPIC_API_KEY</code> - For Anthropic Claude models
              </li>
              <li className="text-red-600 dark:text-red-400">
                <code className="bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded text-sm">GOOGLE_GENERATIVE_AI_API_KEY</code> - For Google Gemini models
              </li>
            </ul>
            <p className="text-sm text-red-600 dark:text-red-400">
              Please add at least one API key to your <code className="bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded">.env</code> file and restart the server.
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            <p>Need help? Check the <Link href="https://github.com/PipedreamHQ/mcp-chat?tab=readme-ov-file#prerequisites" className="underline hover:text-foreground">README</Link> for setup instructions.</p>
          </div>
        </div>
      </div>
    );
  }

  // Layout adjustment for signed-out users with sunset background
  if (!isSignedIn) {
    return (
      <>
        <div className="relative flex flex-col min-w-0 h-dvh overflow-hidden">
          {/* Sunset gradient background mimicking the LA/Miami vibe */}
          <div
            className="absolute inset-0 z-0"
            style={{
              background: `
                linear-gradient(
                  to bottom,
                  #2D1B69 0%,
                  #8B3A62 25%,
                  #CD5C5C 40%,
                  #FF6B6B 55%,
                  #FFA07A 70%,
                  #FFB347 85%,
                  #4A4E69 100%
                )`
            }}
          />

          {/* Show welcome message only when there are no messages */}
          {messages.length === 0 ? (
            <div className="relative z-10 flex-1 flex flex-col justify-center items-center px-4">
              {/* Glassmorphism Sign In Card */}
              <div className="relative">
                <div
                  className="backdrop-blur-2xl bg-white/[0.08] border border-white/[0.15] rounded-3xl p-16 shadow-2xl min-w-[400px]"
                  style={{
                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                  }}
                >
                  <div className="text-center space-y-10">
                    <Button
                      onClick={() => window.location.href = '/api/auth/signin'}
                      className="w-full backdrop-blur-xl bg-white/[0.15] hover:bg-white/[0.25] border border-white/[0.18] text-white font-medium py-8 px-12 text-xl rounded-2xl transition-all duration-500 shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-[1.02] hover:border-white/30"
                      style={{
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                      }}
                      size="lg"
                    >
                      Sign In
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Messages container - only show when there are messages */}
              <Messages
                chatId={id}
                status={status}
                votes={votes}
                messages={messages}
                setMessages={setMessages}
                reload={reload}
                isReadonly={isReadonly}
                isArtifactVisible={isArtifactVisible}
                append={append}
                isSignedIn={false}
              />

              {/* Sticky input form at the bottom for chat pages */}
              <form className="flex mx-auto px-4 bg-background pb-4 md:pb-6 gap-2 w-full md:max-w-3xl">
                {!isReadonly && (
                  <MultimodalInput
                    chatId={id}
                    input={input}
                    setInput={setInput}
                    handleSubmit={handleSubmit}
                    status={status}
                    stop={stop}
                    attachments={attachments}
                    setAttachments={setAttachments}
                    messages={messages}
                    setMessages={setMessages}
                    append={append}
                  />
                )}
              </form>
            </>
          )}
        </div>

        <Artifact
          chatId={id}
          input={input}
          setInput={setInput}
          handleSubmit={handleSubmit}
          status={status}
          stop={stop}
          attachments={attachments}
          setAttachments={setAttachments}
          append={append}
          messages={messages}
          setMessages={setMessages}
          reload={reload}
          votes={votes}
          isReadonly={isReadonly}
        />
      </>
    );
  }

  // Default layout for signed-in users
  return (
    <>
      <div className="flex flex-col min-w-0 h-dvh bg-background">
        <ChatHeader
          chatId={id}
          selectedModelId={selectedChatModel}
          selectedVisibilityType={selectedVisibilityType}
          isReadonly={isReadonly}
        />

        <Messages
          chatId={id}
          status={status}
          votes={votes}
          messages={messages}
          setMessages={setMessages}
          reload={reload}
          isReadonly={isReadonly}
          isArtifactVisible={isArtifactVisible}
          append={append}
        />

        <form className="flex mx-auto px-4 bg-background pb-4 md:pb-6 gap-2 w-full md:max-w-3xl">
          {!isReadonly && (
            <MultimodalInput
              chatId={id}
              input={input}
              setInput={setInput}
              handleSubmit={handleSubmit}
              status={status}
              stop={stop}
              attachments={attachments}
              setAttachments={setAttachments}
              messages={messages}
              setMessages={setMessages}
              append={append}
            />
          )}
        </form>
      </div>

      <Artifact
        chatId={id}
        input={input}
        setInput={setInput}
        handleSubmit={handleSubmit}
        status={status}
        stop={stop}
        attachments={attachments}
        setAttachments={setAttachments}
        append={append}
        messages={messages}
        setMessages={setMessages}
        reload={reload}
        votes={votes}
        isReadonly={isReadonly}
      />
    </>
  );
}
