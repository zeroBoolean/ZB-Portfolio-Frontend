"use client";

import { useEffect, useState } from "react";
import api from '@/app/lib/api'
import { CheckCircle, Mail, Trash2 } from "lucide-react";

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await api.get("/contact");
      setMessages(response.data);
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await api.delete(`/contact/${id}`);
      fetchMessages();
    } catch (error) {
      console.error("Failed to delete message:", error);
    }
  };

  const toggleRead = async (id: string, currentStatus: boolean) => {
    try {
      await api.patch(`/contact/${id}`, { read: !currentStatus });
      fetchMessages();
    } catch (error) {
      console.error("Failed to update message:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[--color-primary-500]"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Messages
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Contact form submissions
        </p>
      </div>

      <div className="space-y-4">
        {messages.map((message: any) => (
          <div
            key={message._id}
            className={`card p-6 ${message.read ? "opacity-75" : ""}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Mail size={24} className="text-[--color-primary-500]" />
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-gray-100">
                    {message.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {message.email}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date(message.createdAt).toLocaleDateString()}
                </span>
                {!message.read && (
                  <span className="w-2 h-2 bg-[--color-primary-500] rounded-full"></span>
                )}
              </div>
            </div>

            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {message.message}
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => toggleRead(message._id, message.read)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                  message.read
                    ? "bg-gray-500 hover:bg-gray-600"
                    : "bg-green-500 hover:bg-green-600"
                } text-white`}
              >
                <CheckCircle size={16} />
                {message.read ? "Mark Unread" : "Mark Read"}
              </button>
              <button
                onClick={() => handleDelete(message._id)}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {messages.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No messages yet!</p>
        </div>
      )}
    </div>
  );
}
