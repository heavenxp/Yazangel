import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Conversation, Message, User } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, Send, ArrowLeft } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface MessagingDialogProps {
  currentUserId: string;
  trigger?: React.ReactNode;
  recipientId?: string;
}

export function MessagingDialog({
  currentUserId,
  trigger,
  recipientId,
}: MessagingDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation & { otherUser?: User; lastMessage?: Message }>();
  const [messageText, setMessageText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const { data: conversations = [] } = useQuery<
    (Conversation & { otherUser?: User; lastMessage?: Message })[]
  >({
    queryKey: ["/api/conversations"],
    enabled: open && !recipientId,
  });

  const { data: messages = [] } = useQuery<(Message & { sender?: User })[]>({
    queryKey: [`/api/conversations/${selectedConversation?.id}/messages`],
    enabled: !!selectedConversation,
    refetchInterval: 3000, // Poll for new messages every 3 seconds
  });

  const createConversationMutation = useMutation({
    mutationFn: (recipientId: string) =>
      apiRequest("/api/conversations", {
        method: "POST",
        body: JSON.stringify({ recipientId }),
      }),
    onSuccess: (conversation: Conversation) => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      setSelectedConversation(conversation);
    },
  });

  const sendMessageMutation = useMutation({
    mutationFn: (content: string) =>
      apiRequest("/api/messages", {
        method: "POST",
        body: JSON.stringify({
          conversationId: selectedConversation?.id,
          content,
        }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`/api/conversations/${selectedConversation?.id}/messages`],
      });
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      setMessageText("");
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to send message",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (recipientId && open && !selectedConversation) {
      createConversationMutation.mutate(recipientId);
    }
  }, [recipientId, open, selectedConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (messageText.trim() && selectedConversation) {
      sendMessageMutation.mutate(messageText);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" data-testid="button-open-messages">
            <MessageCircle className="w-4 h-4" />
            Messages
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-3xl h-[600px] flex flex-col p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <div className="flex items-center gap-2">
            {selectedConversation && (
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setSelectedConversation(undefined)}
                data-testid="button-back-to-conversations"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
            )}
            <DialogTitle>
              {selectedConversation
                ? `${selectedConversation.otherUser?.firstName || "User"}`
                : "Messages"}
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          {!selectedConversation ? (
            <ScrollArea className="h-full">
              <div className="p-4 space-y-2">
                {conversations.length === 0 ? (
                  <div className="text-center text-muted-foreground py-8">
                    <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No conversations yet</p>
                  </div>
                ) : (
                  conversations.map((conversation) => (
                    <button
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation)}
                      className="w-full flex items-center gap-3 p-3 rounded-lg hover-elevate active-elevate-2 text-left"
                      data-testid={`button-conversation-${conversation.id}`}
                    >
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={conversation.otherUser?.profileImageUrl || undefined}
                        />
                        <AvatarFallback>
                          {conversation.otherUser?.firstName?.[0]}
                          {conversation.otherUser?.lastName?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-sm">
                            {conversation.otherUser?.firstName}{" "}
                            {conversation.otherUser?.lastName}
                          </p>
                          {conversation.lastMessage && (
                            <span className="text-xs text-muted-foreground">
                              {formatDistanceToNow(
                                new Date(conversation.lastMessage.createdAt),
                                { addSuffix: true }
                              )}
                            </span>
                          )}
                        </div>
                        {conversation.lastMessage && (
                          <p className="text-sm text-muted-foreground truncate">
                            {conversation.lastMessage.content}
                          </p>
                        )}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </ScrollArea>
          ) : (
            <div className="flex flex-col h-full">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {messages.length === 0 ? (
                    <div className="text-center text-muted-foreground py-8">
                      <p>No messages yet. Start the conversation!</p>
                    </div>
                  ) : (
                    messages.map((message) => {
                      const isOwn = message.senderId === currentUserId;
                      return (
                        <div
                          key={message.id}
                          className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
                          data-testid={`message-${message.id}`}
                        >
                          <div
                            className={`max-w-[70%] rounded-lg p-3 ${
                              isOwn
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted"
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p
                              className={`text-xs mt-1 ${
                                isOwn
                                  ? "text-primary-foreground/70"
                                  : "text-muted-foreground"
                              }`}
                            >
                              {formatDistanceToNow(new Date(message.createdAt), {
                                addSuffix: true,
                              })}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Input
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    data-testid="input-message"
                  />
                  <Button
                    size="icon"
                    onClick={handleSendMessage}
                    disabled={!messageText.trim() || sendMessageMutation.isPending}
                    data-testid="button-send-message"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
