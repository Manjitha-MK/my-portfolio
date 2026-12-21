import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import {
  FiMail,
  FiTrash2,
  FiCheckCircle,
  FiClock,
  FiRefreshCw,
  FiArrowUpRight,
  FiInbox,
  FiX,
} from "react-icons/fi";

const API_URL = `${import.meta.env.VITE_API_URL}/api/contact`;

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [filter, setFilter] = useState("all");

  const getToken = () => sessionStorage.getItem("adminToken");

  // Fetch messages
  const fetchMessages = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${API_URL}/messages`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setMessages(response.data.messages || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Mark message as read
  const handleMarkAsRead = async (id) => {
    try {
      await axios.patch(
        `${API_URL}/messages/${id}/read`,
        {},
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        },
      );

      setMessages((previous) =>
        previous.map((message) =>
          message._id === id ? { ...message, isRead: true } : message,
        ),
      );

      setSelectedMessage((previous) =>
        previous?._id === id ? { ...previous, isRead: true } : previous,
      );

      toast.success("Message marked as read");
    } catch (error) {
      toast.error("Failed to update message");
    }
  };

  // Open message
  const handleOpenMessage = (message) => {
    setSelectedMessage(message);

    if (!message.isRead) {
      handleMarkAsRead(message._id);
    }
  };

  // Delete message
  const handleDeleteMessage = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?",
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}/messages/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setMessages((previous) =>
        previous.filter((message) => message._id !== id),
      );

      setSelectedMessage((previous) =>
        previous?._id === id ? null : previous,
      );

      toast.success("Message deleted successfully");
    } catch (error) {
      toast.error("Failed to delete message");
    }
  };

  const unreadCount = messages.filter((message) => !message.isRead).length;

  const filteredMessages = messages.filter((message) => {
    if (filter === "unread") return !message.isRead;
    if (filter === "read") return message.isRead;
    return true;
  });

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] dark:bg-gray-900 p-5 sm:p-8">
      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B29459]">
            Communication
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#17231C] dark:text-white">
            Messages
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage messages received through your portfolio.
          </p>
        </div>

        <button
          onClick={fetchMessages}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#17231C] px-5 py-3 text-sm font-semibold text-[#F5F5F0] hover:bg-[#294735] transition disabled:opacity-60"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <div className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Messages
            </p>
            <FiInbox className="text-2xl text-[#B29459]" />
          </div>

          <h2 className="mt-4 text-3xl font-bold text-[#17231C] dark:text-white">
            {messages.length}
          </h2>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Unread Messages
            </p>
            <FiMail className="text-2xl text-amber-500" />
          </div>

          <h2 className="mt-4 text-3xl font-bold text-[#17231C] dark:text-white">
            {unreadCount}
          </h2>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Read Messages
            </p>
            <FiCheckCircle className="text-2xl text-emerald-600" />
          </div>

          <h2 className="mt-4 text-3xl font-bold text-[#17231C] dark:text-white">
            {messages.length - unreadCount}
          </h2>
        </div>
      </div>

      {/* Messages Section */}
      <div className="rounded-2xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        {/* Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 border-b border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-[#17231C] dark:text-white">
            Inbox
          </h2>

          <div className="flex gap-2">
            {["all", "unread", "read"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold capitalize transition ${
                  filter === item
                    ? "bg-[#17231C] text-[#C6A96B]"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Message List */}
        {loading ? (
          <div className="py-20 text-center text-gray-500">
            <FiRefreshCw className="mx-auto mb-3 animate-spin text-2xl" />
            Loading messages...
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="py-20 text-center">
            <FiInbox className="mx-auto mb-4 text-4xl text-gray-300" />

            <h3 className="font-semibold text-gray-700 dark:text-white">
              No messages found
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Your inbox is currently empty.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {filteredMessages.map((message) => (
              <div
                key={message._id}
                className={`flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between transition hover:bg-[#F5F5F0]/60 dark:hover:bg-gray-700/40 ${
                  !message.isRead ? "bg-[#C6A96B]/[0.06]" : ""
                }`}
              >
                {/* Message Info */}
                <button
                  onClick={() => handleOpenMessage(message)}
                  className="flex min-w-0 flex-1 items-start gap-4 text-left"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#17231C] text-[#C6A96B]">
                    <FiMail className="text-xl" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-sm text-[#17231C] dark:text-white ${
                          !message.isRead ? "font-bold" : "font-medium"
                        }`}
                      >
                        {message.name}
                      </h3>

                      {!message.isRead && (
                        <span className="rounded-full bg-amber-100 px-2 py-1 text-[10px] font-semibold text-amber-700">
                          NEW
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {message.email}
                    </p>

                    <p className="mt-2 truncate text-sm text-gray-500 dark:text-gray-400">
                      {message.message}
                    </p>

                    <p className="mt-2 text-xs text-gray-400">
                      {formatDate(message.createdAt)}
                    </p>
                  </div>
                </button>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:ml-4">
                  {!message.isRead && (
                    <button
                      onClick={() => handleMarkAsRead(message._id)}
                      title="Mark as read"
                      className="rounded-lg p-3 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-gray-700"
                    >
                      <FiCheckCircle size={18} />
                    </button>
                  )}

                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(message.email)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Reply using Gmail"
                    className="rounded-lg p-3 text-[#C6A96B] hover:bg-red-50 dark:hover:bg-gray-700"
                  >
                    <FiArrowUpRight size={18} />
                  </a>

                  <button
                    onClick={() => handleDeleteMessage(message._id)}
                    title="Delete message"
                    className="rounded-lg p-3 text-red-500 hover:bg-red-50 dark:hover:bg-gray-700"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Message Details Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-gray-800 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B29459]">
                  Message Details
                </p>

                <h2 className="mt-2 text-xl font-bold text-[#17231C] dark:text-white">
                  {selectedMessage.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedMessage(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                aria-label="Close message"
              >
                <FiX size={22} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <p className="text-xs font-semibold uppercase text-gray-400">
                  Email Address
                </p>
                <p className="mt-2 text-sm text-[#17231C] dark:text-white">
                  {selectedMessage.email}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-gray-400">
                  Received
                </p>
                <p className="mt-2 text-sm text-[#17231C] dark:text-white">
                  {formatDate(selectedMessage.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-gray-400">
                  Message
                </p>

                <div className="mt-3 whitespace-pre-wrap break-words rounded-xl bg-[#F5F5F0] p-5 text-sm leading-7 text-[#17231C]">
                  {selectedMessage.message}
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-3">
                <button
                  onClick={() => handleDeleteMessage(selectedMessage._id)}
                  className="flex items-center gap-2 rounded-xl bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
                >
                  <FiTrash2 />
                  Delete
                </button>

                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    selectedMessage.email,
                  )}&su=${encodeURIComponent("Re: Your message to my portfolio")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-[#17231C] px-5 py-3 text-sm font-semibold text-[#C6A96B] hover:bg-[#294735]"
                >
                  <FiMail />
                  Reply
                  <FiArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
