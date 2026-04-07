'use client';

import { useChat } from '@/hooks/useChat';
import { useQuickMessage } from '@/hooks/useQuickMessage';
import { DemoProvider } from '@/context/DemoContext';
import { AmbientMeshGradients } from '@/components/ui/AmbientMeshGradients';
import { StopDemoButton } from '@/components/ui/StopDemoButton';
import { ManagerNotification } from '@/components/ui/ManagerNotification';
import { useLanguage } from '@/context/LanguageContext';
import { DesktopLayoutVelvetSpa, MobileLayoutVelvetSpa, TourManager, TourExitButton } from './index';
import { velvetSpaConfig } from './config';

function VelvetSpaContent() {
  const { messages, isTyping, handleSendMessage } = useChat({
    apiUrl: process.env.NEXT_PUBLIC_API_URL,
    initialMessages: [velvetSpaConfig.initialMessages.en],
    enableDataRefresh: true,
    tourStorageKey: velvetSpaConfig.tourStorageKey,
    skipLanguage: true,
  });
  const { t } = useLanguage();
  const handleQuickMessage = useQuickMessage(handleSendMessage);

  return (
    <main
      className="fixed inset-0 flex flex-col bg-[#050505] text-white h-[100dvh]"
    >
      <AmbientMeshGradients />

      <DesktopLayoutVelvetSpa
        messages={messages}
        isTyping={isTyping}
        onSendMessage={handleSendMessage}
        onQuickMessage={handleQuickMessage}
      />

      <MobileLayoutVelvetSpa
        messages={messages}
        isTyping={isTyping}
        onSendMessage={handleSendMessage}
        onQuickMessage={handleQuickMessage}
      />

      <StopDemoButton
        onStop={() => handleSendMessage(t.chat.stopKeyword)}
        position="desktop"
        className="hidden lg:block"
      />
      <StopDemoButton
        onStop={() => handleSendMessage(t.chat.stopKeyword)}
        position="mobile"
        className="lg:hidden"
      />

      <TourExitButton />

      <TourManager />

      <ManagerNotification />
    </main>
  );
}

export default function VelvetSpaPage() {
  return (
    <DemoProvider available={false}>
      <VelvetSpaContent />
    </DemoProvider>
  );
}
