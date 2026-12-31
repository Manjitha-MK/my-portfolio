
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import {
  FiMail,
  FiTrash2,
  FiCheckCircle,
  FiRefreshCw,
  FiArrowUpRight,
  FiInbox,
  FiX,
  FiClock,
  FiMessageSquare,
} from "react-icons/fi";

const API_URL = `${import.meta.env.VITE_API_URL}/api/contact`;

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [filter, setFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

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
      console.error("Fetch messages error:", error);
      toast.error(
        error.response?.data?.message || "Failed to load messages"
      );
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
      setUpdatingId(id);

      await axios.patch(
        `${API_URL}/messages/${id}/read`,
        {},
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      setMessages((previous) =>
        previous.map((message) =>
          message._id === id
            ? { ...message, isRead: true }
            : message
        )
      );

      setSelectedMessage((previous) =>
        previous?._id === id
          ? { ...previous, isRead: true }
          : previous
      );

      toast.success("Message marked as read");
    } catch (error) {
      console.error("Mark as read error:", error);
      toast.error(
        error.response?.data?.message || "Failed to update message"
      );
    } finally {
      setUpdatingId(null);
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
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await axios.delete(`${API_URL}/messages/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setMessages((previous) =>
        previous.filter((message) => message._id !== id)
      );

      setSelectedMessage((previous) =>
        previous?._id === id ? null : previous
      );

      toast.success("Message deleted successfully");
    } catch (error) {
      console.error("Delete message error:", error);
      toast.error(
        error.response?.data?.message || "Failed to delete message"
      );
    } finally {
      setDeletingId(null);
    }
  };

  const unreadCount = messages.filter(
    (message) => !message.isRead
  ).length;

  const readCount = messages.length - unreadCount;

  const filteredMessages = messages.filter((message) => {
    if (filter === "unread") return !message.isRead;
    if (filter === "read") return message.isRead;
    return true;
  });

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString();
  };

  return (
    <div className="w-full min-h-screen text-[#F5F5F0]">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">

        <div>
          <div className="flex items-center gap-2 text-[#C6A96B] mb-2">
            <FiMessageSquare size={17} />

            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Communication
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold text-[#F5F5F0]">
            Messages
          </h1>

          <p className="mt-2 text-sm text-[#A4AEA8]">
            Manage messages received through your portfolio.
          </p>
        </div>

        <button
          onClick={fetchMessages}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#17231C] px-5 py-3 text-sm font-semibold text-[#F5F5F0] hover:border-[#C6A96B]/40 hover:text-[#C6A96B] transition disabled:opacity-50"
        >
          <FiRefreshCw
            className={loading ? "animate-spin" : ""}
          />
          Refresh Inbox
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">

        {/* Total */}
        <div className="rounded-2xl bg-[#0D1711] border border-white/10 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#A4AEA8]">
              Total Messages
            </p>

            <div className="w-11 h-11 rounded-xl bg-[#C6A96B]/10 flex items-center justify-center">
              <FiInbox className="text-xl text-[#C6A96B]" />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-semibold text-[#F5F5F0]">
            {messages.length}
          </h2>

          <p className="text-xs text-[#A4AEA8] mt-1">
            All received messages
          </p>
        </div>

        {/* Unread */}
        <div className="rounded-2xl bg-[#0D1711] border border-white/10 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#A4AEA8]">
              Unread Messages
            </p>

            <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <FiMail className="text-xl text-[#C6A96B]" />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-semibold text-[#F5F5F0]">
            {unreadCount}
          </h2>

          <p className="text-xs text-[#A4AEA8] mt-1">
            Messages waiting for your attention
          </p>
        </div>

        {/* Read */}
        <div className="rounded-2xl bg-[#0D1711] border border-white/10 p-5 sm:p-6 sm:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#A4AEA8]">
              Read Messages
            </p>

            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <FiCheckCircle className="text-xl text-emerald-400" />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-semibold text-[#F5F5F0]">
            {readCount}
          </h2>

          <p className="text-xs text-[#A4AEA8] mt-1">
            Messages already reviewed
          </p>
        </div>
      </div>

      {/* Inbox */}
      <div className="rounded-2xl bg-[#0D1711] border border-white/10 overflow-hidden">

        {/* Inbox Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 sm:p-6 border-b border-white/10">

          <div>
            <h2 className="font-semibold text-[#F5F5F0]">
              Inbox
            </h2>

            <p className="text-xs text-[#A4AEA8] mt-1">
              {filteredMessages.length} messages displayed
            </p>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {["all", "unread", "read"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-4 py-2.5 text-xs font-semibold capitalize whitespace-nowrap transition ${
                  filter === item
                    ? "bg-[#C6A96B] text-[#080D0B]"
                    : "bg-[#17231C] text-[#A4AEA8] hover:text-[#F5F5F0] border border-white/5"
                }`}
              >
                {item}
                {item === "unread" && unreadCount > 0 && (
                  <span className="ml-2">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-[#A4AEA8]">
            <FiRefreshCw className="animate-spin text-2xl text-[#C6A96B] mb-4" />
            <p className="text-sm">Loading messages...</p>
          </div>
        ) : filteredMessages.length === 0 ? (
          /* Empty State */
          <div className="py-20 px-5 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#17231C] flex items-center justify-center mb-5">
              <FiInbox className="text-3xl text-[#C6A96B]" />
            </div>

            <h3 className="font-semibold text-[#F5F5F0]">
              No messages found
            </h3>

            <p className="mt-2 text-sm text-[#A4AEA8]">
              {filter === "all"
                ? "Your inbox is currently empty."
                : `There are no ${filter} messages.`}
            </p>
          </div>
        ) : (
          /* Message List */
          <div className="divide-y divide-white/5">

            {filteredMessages.map((message) => (
              <div
                key={message._id}
                className={`flex flex-col sm:flex-row sm:items-center gap-4 p-5 sm:px-6 transition hover:bg-white/[0.025] ${
                  !message.isRead
                    ? "bg-[#C6A96B]/[0.035]"
                    : ""
                }`}
              >

                {/* Message Information */}
                <button
                  onClick={() => handleOpenMessage(message)}
                  className="flex min-w-0 flex-1 items-start gap-4 text-left"
                >
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#17231C] text-[#C6A96B] border border-white/5">
                    <FiMail className="text-xl" />

                    {!message.isRead && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#C6A96B] border-2 border-[#0D1711]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-sm text-[#F5F5F0] ${
                          !message.isRead
                            ? "font-bold"
                            : "font-medium"
                        }`}
                      >
                        {message.name}
                      </h3>

                      {!message.isRead && (
                        <span className="rounded-full bg-[#C6A96B]/10 border border-[#C6A96B]/20 px-2 py-1 text-[9px] font-bold tracking-wider text-[#C6A96B]">
                          NEW
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-[#A4AEA8] break-all">
                      {message.email}
                    </p>

                    <p className="mt-2 text-sm text-[#A4AEA8] line-clamp-2 leading-relaxed">
                      {message.message}
                    </p>

                    <div className="flex items-center gap-2 mt-3 text-[11px] text-[#7F8D84]">
                      <FiClock size={12} />
                      {formatDate(message.createdAt)}
                    </div>
                  </div>
                </button>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:ml-4 pl-16 sm:pl-0">

                  {!message.isRead && (
                    <button
                      onClick={() => handleMarkAsRead(message._id)}
                      disabled={updatingId === message._id}
                      title="Mark as read"
                      className="rounded-lg p-2.5 text-emerald-400 hover:bg-emerald-500/10 transition disabled:opacity-40"
                    >
                      {updatingId === message._id ? (
                        <FiRefreshCw className="animate-spin" size={18} />
                      ) : (
                        <FiCheckCircle size={18} />
                      )}
                    </button>
                  )}

                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(message.email)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Reply using Gmail"
                    className="rounded-lg p-2.5 text-[#C6A96B] hover:bg-[#C6A96B]/10 transition"
                  >
                    <FiArrowUpRight size={18} />
                  </a>

                  <button
                    onClick={() => handleDeleteMessage(message._id)}
                    disabled={deletingId === message._id}
                    title="Delete message"
                    className="rounded-lg p-2.5 text-red-400 hover:bg-red-500/10 transition disabled:opacity-40"
                  >
                    {deletingId === message._id ? (
                      <FiRefreshCw className="animate-spin" size={18} />
                    ) : (
                      <FiTrash2 size={18} />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Message Details Modal */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedMessage(null);
            }
          }}
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1711] border border-white/10 shadow-2xl">

            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0D1711] p-5 sm:p-6">

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A96B]">
                  Message Details
                </p>

                <h2 className="mt-2 text-xl font-semibold text-[#F5F5F0] break-words">
                  {selectedMessage.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedMessage(null)}
                className="rounded-lg p-2 text-[#A4AEA8] hover:bg-white/10 hover:text-white transition"
                aria-label="Close message"
              >
                <FiX size={22} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-5 sm:p-7">

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7F8D84]">
                  Email Address
                </p>

                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="mt-2 inline-block text-sm text-[#C6A96B] hover:underline break-all"
                >
                  {selectedMessage.email}
                </a>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7F8D84]">
                  Received
                </p>

                <p className="mt-2 text-sm text-[#F5F5F0]">
                  {formatDate(selectedMessage.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7F8D84]">
                  Message
                </p>

                <div className="mt-3 whitespace-pre-wrap break-words rounded-xl border border-white/5 bg-[#17231C] p-5 text-sm leading-7 text-[#D5DCD6]">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-3 border-t border-white/10">

                <button
                  onClick={() =>
                    handleDeleteMessage(selectedMessage._id)
                  }
                  disabled={deletingId === selectedMessage._id}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 hover:bg-red-500/20 transition disabled:opacity-40"
                >
                  <FiTrash2 />
                  {deletingId === selectedMessage._id
                    ? "Deleting..."
                    : "Delete"}
                </button>

                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(selectedMessage.email)}&su=${encodeURIComponent("Re: Your message to my portfolio")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#C6A96B] px-5 py-3 text-sm font-semibold text-[#080D0B] hover:bg-[#D7BB83] transition"
                >
                  <FiMail />
                  Reply via Gmail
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
