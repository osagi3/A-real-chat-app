"use client";
import React, { useState } from "react";

export type Message = {
  id: number;
  text: string;
  sender: "me" | "them";
};

export default function ChatBar() {
  const [message, setMessage] = useState<Message[]>([
    { id: 1, text: "hello", sender: "me" },
    { id: 2, text: "how are you", sender: "them" },
  ]);

  const [typeMessage, setTypeMessage] = useState<string>("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!typeMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      text: typeMessage,
      sender: "me",
    };

    setMessage([...message, newMessage]);
    setTypeMessage("");
  };

  return (
    <div className="flex flex-col flex-grow h-full rounded-lg bg-red-100 text-white">
      <div className="overflow-y-auto p-4 flex-1 flex flex-col gap-4">
        {message.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.sender === "me" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-2xl max-w-md text-sm ${
                msg.sender === "me"
                  ? "bg-red-600 text-white rounded-tr-none"
                  : "bg-red-800 text-slate-100 rounded-tl-none border border-red-700"
              }`}
            >
              <p>{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSendMessage}
        className="flex items-center gap-3 p-4 bg-red-900 border-t border-red-400 w-full"
      >
        <input
          type="text"
          placeholder="chat.."
          value={typeMessage}
          onChange={(e) => setTypeMessage(e.target.value)}
          className="flex-grow bg-red-200 text-black border border-yellow-300 placeholder-red-400 outline-none px-4 py-2 rounded-lg"
        />
        <button
          type="submit"
          className="bg-yellow-400 text-white px-5 py-2 rounded-lg font-medium transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
}
