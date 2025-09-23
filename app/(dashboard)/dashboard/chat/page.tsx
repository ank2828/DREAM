'use client'

import dynamic from 'next/dynamic'

const Chat = dynamic(() => import('@/components/chat').then(mod => mod.Chat), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <div className="text-muted-foreground">Loading chat...</div>
    </div>
  )
})

export default function ChatPage() {
  return (
    <div className="flex h-full">
      <Chat />
    </div>
  )
}