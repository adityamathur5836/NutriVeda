'use client';

import { useState, useEffect, useRef } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { formatRelativeTime } from '@/lib/utils';
import { useToast } from '@/components/ui/Toast';
import {
  MessageIcon,
  SendIcon,
  SearchIcon,
  PhoneIcon,
  VideoIcon,
  MoreIcon,
  AttachmentIcon,
  EmojiIcon
} from '@/components/ui/Icons';

interface Message {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar?: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
}

interface ChatMessage {
  id: string;
  senderId: string;
  senderType: 'doctor' | 'patient';
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'file';
}

const mockMessages: Message[] = [
  {
    id: '1',
    patientId: 'p1',
    patientName: 'Sarah Johnson',
    lastMessage: 'Thank you for the diet plan! I have a question about the breakfast options.',
    timestamp: '2024-01-15T10:30:00Z',
    unreadCount: 2,
    isOnline: true,
  },
  {
    id: '2',
    patientId: 'p2',
    patientName: 'Michael Chen',
    lastMessage: 'I\'ve been following the meal plan for a week now and feeling much better!',
    timestamp: '2024-01-15T09:15:00Z',
    unreadCount: 0,
    isOnline: false,
  },
  {
    id: '3',
    patientId: 'p3',
    patientName: 'Emily Davis',
    lastMessage: 'Could we schedule a follow-up appointment?',
    timestamp: '2024-01-14T16:45:00Z',
    unreadCount: 1,
    isOnline: true,
  },
];

const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    senderId: 'p1',
    senderType: 'patient',
    content: 'Hi Dr. Smith, I hope you\'re doing well!',
    timestamp: '2024-01-15T10:00:00Z',
    type: 'text',
  },
  {
    id: '2',
    senderId: 'doctor',
    senderType: 'doctor',
    content: 'Hello Sarah! I\'m doing great, thank you. How are you feeling with the new diet plan?',
    timestamp: '2024-01-15T10:05:00Z',
    type: 'text',
  },
  {
    id: '3',
    senderId: 'p1',
    senderType: 'patient',
    content: 'Much better! I have more energy and my digestion has improved. Thank you for the diet plan! I have a question about the breakfast options.',
    timestamp: '2024-01-15T10:30:00Z',
    type: 'text',
  },
];

export default function MessagesPage() {
  const { addToast } = useToast();
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(mockMessages[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      // Simulate receiving new messages occasionally
      if (Math.random() < 0.1) { // 10% chance every 5 seconds
        simulateIncomingMessage();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const simulateIncomingMessage = () => {
    if (!selectedMessage) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      senderId: selectedMessage.patientId,
      senderType: 'patient',
      content: 'Thank you for your help, Doctor!',
      timestamp: new Date().toISOString(),
      type: 'text'
    };

    setChatMessages(prev => [...prev, newMsg]);

    // Update last message in conversation list
    setMessages(prev => prev.map(msg =>
      msg.id === selectedMessage.id
        ? { ...msg, lastMessage: newMsg.content, timestamp: newMsg.timestamp, unreadCount: msg.unreadCount + 1 }
        : msg
    ));
  };

  const filteredMessages = messages.filter(message =>
    message.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedMessage) return;

    const messageToSend: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'doctor',
      senderType: 'doctor',
      content: newMessage.trim(),
      timestamp: new Date().toISOString(),
      type: 'text'
    };

    // Add message to chat
    setChatMessages(prev => [...prev, messageToSend]);

    // Update last message in conversation list
    setMessages(prev => prev.map(msg =>
      msg.id === selectedMessage.id
        ? { ...msg, lastMessage: messageToSend.content, timestamp: messageToSend.timestamp }
        : msg
    ));

    setNewMessage('');

    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      // Simulate patient response occasionally
      if (Math.random() < 0.3) {
        simulateIncomingMessage();
      }
    }, 2000);

    try {
      // Send to backend
      const token = localStorage.getItem('authToken');
      await fetch('http://localhost:5001/api/messages', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patient_id: selectedMessage.patientId,
          content: messageToSend.content,
          type: 'text'
        })
      });
    } catch (error) {
      console.error('Error sending message:', error);
      addToast({
        type: 'error',
        title: 'Message Failed',
        message: 'Failed to send message. Please try again.'
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSelectMessage = (message: Message) => {
    setSelectedMessage(message);
    // Mark as read
    setMessages(prev => prev.map(msg =>
      msg.id === message.id ? { ...msg, unreadCount: 0 } : msg
    ));
  };

  return (
    <DashboardLayout>
      <div className="h-screen flex">
        {/* Messages List */}
        <div className="w-80 bg-white border-r border-border-light flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-border-light">
            <h1 className="text-xl font-display font-bold text-text-primary mb-4">
              Messages
            </h1>
            
            {/* Search */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-tertiary">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300"
              />
            </div>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto">
            {filteredMessages.map((message) => (
              <div
                key={message.id}
                onClick={() => handleSelectMessage(message)}
                className={`p-4 border-b border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors ${
                  selectedMessage?.id === message.id ? 'bg-blue-50 border-r-2 border-r-blue-500' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center">
                      <span className="text-primary-700 font-semibold">
                        {message.patientName.charAt(0)}
                      </span>
                    </div>
                    {message.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium text-text-primary truncate">
                        {message.patientName}
                      </h3>
                      <span className="text-xs text-text-tertiary">
                        {formatRelativeTime(message.timestamp)}
                      </span>
                    </div>
                    
                    <p className="text-sm text-text-secondary line-clamp-2">
                      {message.lastMessage}
                    </p>
                    
                    {message.unreadCount > 0 && (
                      <div className="mt-2">
                        <span className="inline-flex items-center justify-center w-5 h-5 bg-primary-500 text-white text-xs rounded-full">
                          {message.unreadCount}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedMessage ? (
            <>
              {/* Chat Header */}
              <div className="p-6 border-b border-border-light bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center">
                        <span className="text-primary-700 font-semibold">
                          {selectedMessage.patientName.charAt(0)}
                        </span>
                      </div>
                      {selectedMessage.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div>
                      <h2 className="font-semibold text-text-primary">
                        {selectedMessage.patientName}
                      </h2>
                      <p className="text-sm text-text-tertiary">
                        {selectedMessage.isOnline ? 'Online' : 'Last seen recently'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-neutral-100 rounded-lg transition-colors">
                      <span className="text-text-secondary">📞</span>
                    </button>
                    <button className="p-2 hover:bg-neutral-100 rounded-lg transition-colors">
                      <span className="text-text-secondary">📹</span>
                    </button>
                    <button className="p-2 hover:bg-neutral-100 rounded-lg transition-colors">
                      <span className="text-text-secondary">ℹ️</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
                <div className="space-y-4">
                  {chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderType === 'doctor' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                          message.senderType === 'doctor'
                            ? 'bg-primary-500 text-white'
                            : 'bg-white text-text-primary shadow-sm'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className={`text-xs mt-1 ${
                          message.senderType === 'doctor' ? 'text-primary-100' : 'text-text-tertiary'
                        }`}>
                          {formatRelativeTime(message.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-slate-200">
                        <div className="flex items-center space-x-1">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                          <span className="text-xs text-slate-500 ml-2">typing...</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Message Input */}
              <div className="p-6 bg-white border-t border-slate-200">
                <div className="flex items-end space-x-3">
                  <button className="p-3 hover:bg-slate-100 rounded-xl transition-colors duration-200">
                    <AttachmentIcon className="text-slate-500" size={20} />
                  </button>

                  <button className="p-3 hover:bg-slate-100 rounded-xl transition-colors duration-200">
                    <EmojiIcon className="text-slate-500" size={20} />
                  </button>

                  <div className="flex-1">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message..."
                      rows={1}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    <SendIcon size={20} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-background-secondary">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  Select a conversation
                </h3>
                <p className="text-text-secondary">
                  Choose a patient from the list to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
