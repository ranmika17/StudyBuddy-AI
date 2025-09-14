import { useState } from "react"
import { ChatSidebar } from "@/components/chat/sidebar"
import { ChatInterface } from "@/components/chat/chat-interface"

const Chat = () => {
  const [activeChat, setActiveChat] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleChatSelect = (chatId: string) => {
    setActiveChat(chatId)
  }

  const handleNewChat = (chatId: string) => {
    setActiveChat(chatId)
    setRefreshKey(prev => prev + 1)
  }

  const handleChatUpdate = () => {
    setRefreshKey(prev => prev + 1)
  }

  return (
    <div className="flex h-screen bg-background">
      <ChatSidebar 
        activeChat={activeChat}
        onChatSelect={handleChatSelect}
        onNewChat={handleNewChat}
      />
      <ChatInterface 
        activeChat={activeChat}
        onChatUpdate={handleChatUpdate}
        onChatSelect={handleChatSelect}
      />
    </div>
  )
}

export default Chat