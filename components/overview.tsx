import { motion } from 'framer-motion';
import { Zap, Sparkles } from 'lucide-react';
import { InfoBanner } from './info-banner';
import { useAuthContext } from './session-provider';

export const Overview = () => {
  const { isAuthDisabled, isPersistenceDisabled } = useAuthContext();

  return (
    <motion.div
      key="overview"
      className="max-w-3xl mx-auto md:mt-20"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ delay: 0.5 }}
    >
      <div className="flex flex-col gap-6 max-w-xl px-4">
        <div className="rounded-xl p-6 flex flex-col gap-8 leading-relaxed text-center">
          <div className="flex flex-row justify-center gap-2 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg blur-lg opacity-25"></div>
              <div className="relative bg-gradient-to-r from-blue-600 to-cyan-600 p-3 rounded-lg">
                <Zap className="size-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Thunderbird Labs
            </h1>
          </div>

          <div className="space-y-4">
            <p className="text-xl font-semibold text-gray-800 dark:text-gray-200">
              AI-Powered Development Assistant
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Built with the Vercel AI SDK, this assistant helps you build, debug, and deploy
              applications faster with intelligent code generation and API integrations.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <Sparkles className="size-4" />
              <span>Powered by advanced language models</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <span>Access to 2,800+ APIs through MCP integration</span>
            </div>
          </div>
        </div>
        <InfoBanner isAuthDisabled={isAuthDisabled} isPersistenceDisabled={isPersistenceDisabled} />
      </div>
    </motion.div>
  );
};
