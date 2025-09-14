import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { 
  Plus, 
  MessageSquare, 
  Trash2, 
  Edit3, 
  Home,
  Settings,
  User,
  LogOut,
  Check,
  X
} from "lucide-react"
import { Link } from "react-router-dom"
import { ThemeToggle } from "@/components/theme-toggle"
import { useAuth } from "@/contexts/AuthContext"
import { supabase } from "@/integrations/supabase/client"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface Chat {
  id: string
  title: string
  created_at: string
  updated_at?: string
}

interface ChatSidebarProps {
  activeChat: string | null;
  onChatSelect: (chatId: string) => void;
  onNewChat: (chatId: string) => void;
}

export function ChatSidebar({ activeChat, onChatSelect, onNewChat }: ChatSidebarProps) {
  const [chats, setChats] = useState<Chat[]>([])
  const [loading, setLoading] = useState(true)
  const [editingChatId, setEditingChatId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState("")
  const { user, signOut } = useAuth()
  const { toast } = useToast()
  
  useEffect(() => {
    if (user) {
      fetchChats()
    }
  }, [user])

  const fetchChats = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('chat_sessions')
        .select('*')
        .order('updated_at', { ascending: false })

      if (error) throw error
      setChats(data || [])
    } catch (error: any) {
      console.error('Error fetching chats:', error)
      toast({
        title: "Error",
        description: "Failed to load chat history",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const createNewChat = async () => {
    try {
      const { data, error } = await supabase
        .from('chat_sessions')
        .insert({
          user_id: user?.id,
          title: 'New Chat'
        })
        .select()
        .single()

      if (error) throw error
      
      const newChat = data
      setChats([newChat, ...chats])
      onNewChat(newChat.id)
    } catch (error: any) {
      console.error('Error creating chat:', error)
      toast({
        title: "Error",
        description: "Failed to create new chat",
        variant: "destructive",
      })
    }
  }
  
  const deleteChat = async (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    
    try {
      const { error } = await supabase
        .from('chat_sessions')
        .delete()
        .eq('id', chatId)

      if (error) throw error

      setChats(chats.filter(chat => chat.id !== chatId))
      
      if (activeChat === chatId && chats.length > 1) {
        const remainingChats = chats.filter(chat => chat.id !== chatId)
        if (remainingChats.length > 0) {
          onChatSelect(remainingChats[0].id)
        }
      }
    } catch (error: any) {
      console.error('Error deleting chat:', error)
      toast({
        title: "Error",
        description: "Failed to delete chat",
        variant: "destructive",
      })
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours} hours ago`
    if (diffInHours < 48) return 'Yesterday'
    return `${Math.floor(diffInHours / 24)} days ago`
  }

  const startEditing = (chatId: string, currentTitle: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setEditingChatId(chatId)
    setEditingTitle(currentTitle)
  }

  const saveEdit = async (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    
    if (!editingTitle.trim()) {
      toast({
        title: "Error",
        description: "Chat title cannot be empty",
        variant: "destructive",
      })
      return
    }

    try {
      const { error } = await supabase
        .from('chat_sessions')
        .update({ title: editingTitle.trim() })
        .eq('id', chatId)

      if (error) throw error

      setChats(chats.map(chat => 
        chat.id === chatId 
          ? { ...chat, title: editingTitle.trim() }
          : chat
      ))
      
      setEditingChatId(null)
      setEditingTitle("")
      
      toast({
        title: "Success",
        description: "Chat renamed successfully",
      })
    } catch (error: any) {
      console.error('Error updating chat title:', error)
      toast({
        title: "Error",
        description: "Failed to rename chat",
        variant: "destructive",
      })
    }
  }

  const cancelEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    setEditingChatId(null)
    setEditingTitle("")
  }

  const handleKeyPress = (e: React.KeyboardEvent, chatId: string) => {
    if (e.key === 'Enter') {
      saveEdit(chatId, e as any)
    } else if (e.key === 'Escape') {
      cancelEdit(e as any)
    }
  }

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Home className="h-5 w-5 text-primary" />
            <span className="font-semibold">StudyMate AI</span>
          </Link>
          <ThemeToggle />
        </div>
        
        <Button 
          onClick={createNewChat}
          className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Chat
        </Button>
      </div>
      
      {/* Chat History */}
      <ScrollArea className="flex-1 px-2">
        <div className="space-y-2 py-4">
          <div className="text-xs font-medium text-muted-foreground px-2 mb-2">
            Recent Chats
          </div>
          
          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-muted/30 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : chats.length > 0 ? (
            chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => onChatSelect(chat.id)}
                className={cn(
                  "group flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200",
                  activeChat === chat.id 
                    ? "bg-primary/10 border border-primary/20" 
                    : "hover:bg-muted/50"
                )}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <MessageSquare className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    {editingChatId === chat.id ? (
                      <Input
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        onKeyDown={(e) => handleKeyPress(e, chat.id)}
                        className="h-6 text-sm px-2 bg-background border-primary"
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <>
                        <div className={cn(
                          "text-sm font-medium truncate",
                          activeChat === chat.id ? "text-primary" : "text-foreground"
                        )}>
                          {chat.title || 'New Chat'}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {formatTimestamp(chat.updated_at || chat.created_at)}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                
                <div className={cn(
                  "flex items-center gap-1 transition-opacity",
                  editingChatId === chat.id 
                    ? "opacity-100" 
                    : "opacity-0 group-hover:opacity-100"
                )}>
                  {editingChatId === chat.id ? (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 hover:text-green-500"
                        onClick={(e) => saveEdit(chat.id, e)}
                      >
                        <Check className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 hover:text-destructive"
                        onClick={cancelEdit}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => startEditing(chat.id, chat.title || 'New Chat', e)}
                      >
                        <Edit3 className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 hover:text-destructive"
                        onClick={(e) => deleteChat(chat.id, e)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-muted-foreground text-sm py-8">
              No chats yet. Start a new conversation!
            </div>
          )}
        </div>
      </ScrollArea>
      
      <Separator />
      
      {/* Footer */}
      <div className="p-4 space-y-2">
        <div className="text-xs text-muted-foreground px-2 mb-2">
          {user?.email}
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-start"
          onClick={() => toast({ title: "Profile", description: "Profile settings coming soon!" })}
        >
          <User className="h-4 w-4 mr-3" />
          Profile
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start"
          onClick={() => toast({ title: "Settings", description: "App settings coming soon!" })}
        >
          <Settings className="h-4 w-4 mr-3" />
          Settings
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start hover:text-destructive"
          onClick={signOut}
        >
          <LogOut className="h-4 w-4 mr-3" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}