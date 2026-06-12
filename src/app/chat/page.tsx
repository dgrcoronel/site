"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, Loader, MessageCircle, X, Zap } from "lucide-react";
import styles from "./chat.module.css";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function DigitalTwinChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      role: "assistant",
      content:
        "Hello! I'm Daniela's Digital Twin. Ask me anything about my career in backend engineering, cloud architecture, legacy system modernization, or anything else related to my professional journey. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // Add user message to chat
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Prepare messages for API (exclude initial message ID)
      const apiMessages = messages
        .filter((m) => m.id !== "initial")
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      // Add current user message
      apiMessages.push({
        role: "user",
        content: inputValue,
      });

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error sending message:", error);

      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: "assistant",
        content:
          "Sorry, I encountered an error while processing your message. Please try again.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.titleSection}>
            <div className={styles.iconWrapper}>
              <Zap className={styles.icon} />
            </div>
            <div>
              <h1 className={styles.title}>Daniela's Digital Twin</h1>
              <p className={styles.subtitle}>
                Chat with my professional AI to learn about my career, expertise, and experience
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.chatContainer}>
        <div className={styles.messagesWrapper}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`${styles.messageGroup} ${
                message.role === "user" ? styles.userMessage : styles.assistantMessage
              }`}
            >
              <div className={styles.messageBubble}>
                {message.role === "assistant" && (
                  <div className={styles.avatarSmall}>
                    <MessageCircle size={16} />
                  </div>
                )}
                <div className={styles.messageContent}>
                  <p>{message.content}</p>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className={`${styles.messageGroup} ${styles.assistantMessage}`}>
              <div className={styles.messageBubble}>
                <div className={styles.avatarSmall}>
                  <Loader size={16} className={styles.loadingSpinner} />
                </div>
                <div className={styles.messageContent}>
                  <p className={styles.thinkingText}>Thinking...</p>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className={styles.inputForm}>
          <div className={styles.inputWrapper}>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me about my career, skills, or experience..."
              className={styles.input}
              disabled={isLoading}
            />
            <button
              type="submit"
              className={styles.sendButton}
              disabled={isLoading || !inputValue.trim()}
              aria-label="Send message"
            >
              {isLoading ? (
                <Loader size={20} className={styles.loadingIcon} />
              ) : (
                <Send size={20} />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
