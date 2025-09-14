import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Bot, User } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { supabase } from "@/integrations/supabase/client"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: string
  content: string
  created_at: string
  session_id?: string
}

interface ChatInterfaceProps {
  activeChat: string | null;
  onChatUpdate: () => void;
  onChatSelect: (chatId: string) => void;
}

export function ChatInterface({ activeChat, onChatUpdate, onChatSelect }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [loading, setLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { user } = useAuth()
  const { toast } = useToast()
  
  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }
  
  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  useEffect(() => {
    if (activeChat) {
      fetchMessages()
    } else {
      setMessages([{
        id: "welcome",
        role: "assistant",
        content: "Hello! I'm StudyMate AI, your personal learning assistant. How can I help you with your studies today?",
        created_at: new Date().toISOString()
      }])
    }
  }, [activeChat])

  const fetchMessages = async () => {
    if (!activeChat) return
    
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('session_id', activeChat)
        .order('created_at', { ascending: true })

      if (error) throw error
      setMessages(data || [])
    } catch (error: any) {
      console.error('Error fetching messages:', error)
      toast({
        title: "Error",
        description: "Failed to load messages",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }
  
  const sendMessage = async () => {
    console.log('sendMessage called', { input: input.trim(), activeChat, user: !!user })
    
    if (!input.trim()) {
      console.log('No input provided')
      return
    }
    
    if (!user) {
      console.log('No user found')
      toast({
        title: "Error",
        description: "You must be logged in to send messages",
        variant: "destructive",
      })
      return
    }
    
    // If no active chat, create one automatically
    if (!activeChat) {
      console.log('No active chat, creating new chat...')
      try {
        const { data: newChat, error } = await supabase
          .from('chat_sessions')
          .insert({
            user_id: user.id,
            title: input.trim().slice(0, 50) + (input.trim().length > 50 ? '...' : '')
          })
          .select()
          .single()
        
        if (error) throw error
        
        console.log('Created new chat:', newChat.id)
        // Call onChatSelect to set this as the active chat
        onChatSelect(newChat.id)
        // Call onChatUpdate to refresh the sidebar
        onChatUpdate()
        
        // Continue with sending the message using the new chat ID
        return sendMessageToChat(newChat.id, input.trim())
      } catch (error: any) {
        console.error('Error creating chat:', error)
        toast({
          title: "Error", 
          description: "Failed to create new chat",
          variant: "destructive",
        })
        return
      }
    }
    
    return sendMessageToChat(activeChat, input.trim())
  }
  
  const sendMessageToChat = async (chatId: string, messageContent: string) => {
    console.log('sendMessageToChat called', { chatId, messageContent })
    
    if (!user) {
      console.log('No user found in sendMessageToChat')
      toast({
        title: "Error",
        description: "You must be logged in to send messages",
        variant: "destructive",
      })
      return
    }
    
    setInput("")
    setIsTyping(true)
    
    try {
      // Verify session exists and belongs to user before inserting message
      const { data: sessionCheck, error: sessionError } = await supabase
        .from('chat_sessions')
        .select('id, user_id')
        .eq('id', chatId)
        .eq('user_id', user.id)
        .single()
      
      if (sessionError || !sessionCheck) {
        console.error('Session verification failed:', sessionError)
        throw new Error('Invalid chat session or access denied')
      }
      
      // Save user message to database
      const { data: userMessage, error: userError } = await supabase
        .from('chat_messages')
        .insert({
          session_id: chatId,
          role: 'user',
          content: messageContent
        })
        .select()
        .single()

      if (userError) {
        console.error('Error inserting user message:', userError)
        throw userError
      }
      
      // Add user message to UI immediately
      setMessages(prev => [...prev, userMessage])
      
      // Prepare messages for OpenAI
      const allMessages = [...messages, userMessage].map(msg => ({
        role: msg.role,
        content: msg.content
      }))

      // Get auth session for headers
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        throw new Error('No authentication session found')
      }

      // Call OpenAI API through edge function using direct fetch for streaming
      const response = await fetch(`https://jlmlmigulfmrmwopzhkb.supabase.co/functions/v1/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpsbWxtaWd1bGZtcm13b3B6aGtiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4MTYzMTgsImV4cCI6MjA3MzM5MjMxOH0.8BPb06WITFD952PRKgO2kyvhic4Wb4D3GOrYQgVtHGM'
        },
        body: JSON.stringify({ messages: allMessages })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      if (!response.body) {
        throw new Error('Response body is null')
      }

      // Handle streaming response
      let aiContent = ''
      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        
        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6)
            if (data === '[DONE]') continue
            
            try {
              const parsed = JSON.parse(data)
              const content = parsed.choices?.[0]?.delta?.content
              if (content) {
                aiContent += content
              }
            } catch (e) {
              // Ignore parsing errors for incomplete chunks
            }
          }
        }
      }

      // Save AI response to database
      const { data: aiMessage, error: aiError } = await supabase
        .from('chat_messages')
        .insert({
          session_id: chatId,
          role: 'assistant',
          content: aiContent
        })
        .select()
        .single()

      if (aiError) throw aiError

      // Update messages with final AI response
      setMessages(prev => [...prev, aiMessage])
      
      // Update chat session timestamp
      await supabase
        .from('chat_sessions')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', chatId)
      
      onChatUpdate()

    } catch (error: any) {
      console.error('Error sending message:', error)
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      })
    } finally {
      setIsTyping(false)
    }
  }
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }
  
  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  return (
    <div className="flex-1 flex flex-col h-screen">
      {/* Chat Header */}
      <div className="p-4 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/ai-avatar.png" />
            <AvatarFallback className="bg-gradient-primary text-primary-foreground">
              <Bot className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold">StudyMate AI</h2>
            <p className="text-xs text-muted-foreground">
              {isTyping ? "AI is typing..." : "Online"}
            </p>
          </div>
        </div>
      </div>
      
      {/* Messages */}
      <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
        <div className="space-y-4 max-w-4xl mx-auto">
          {loading && messages.length === 0 ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-3 animate-pulse">
                  <div className="h-8 w-8 bg-muted rounded-full" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-4 bg-muted rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3 animate-fade-in",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <Avatar className="h-8 w-8 mt-1">
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
                
                <div
                  className={cn(
                    "max-w-[70%] rounded-2xl px-4 py-3 shadow-sm",
                    message.role === "user"
                      ? "bg-gradient-primary text-primary-foreground ml-12"
                      : "bg-card border border-border"
                  )}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </p>
                  <div
                    className={cn(
                      "text-xs mt-2 opacity-70",
                      message.role === "user" ? "text-primary-foreground" : "text-muted-foreground"
                    )}
                  >
                    {formatTime(message.created_at)}
                  </div>
                </div>
                
                {message.role === "user" && (
                  <Avatar className="h-8 w-8 mt-1">
                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))
          )}
          
          {isTyping && (
            <div className="flex gap-3 animate-fade-in">
              <Avatar className="h-8 w-8 mt-1">
                <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="bg-card border border-border rounded-2xl px-4 py-3 shadow-sm">
                <div className="flex gap-1 items-center">
                  <div className="w-2 h-2 bg-primary rounded-full animate-typing" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-typing" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-typing" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      
      {/* Input Area */}
      <div className="p-4 border-t border-border bg-card">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about your studies..."
                className="pr-12 py-3 bg-background border-border focus:border-primary transition-colors"
                disabled={isTyping}
              />
              <Button
                onClick={sendMessage}
                disabled={!input.trim() || isTyping}
                size="icon"
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 bg-gradient-primary hover:shadow-glow transition-all duration-300"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            StudyMate AI can make mistakes. Consider checking important information.
          </p>
        </div>
      </div>
    </div>
  )
}