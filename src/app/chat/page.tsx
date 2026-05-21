import ChatBar from "@/components/chatBar";
import SideBar from "@/components/sideBar";
import React from "react";

export default function Chat() {
  return (
    <div className=" w-full h-screen flex flex-col">
      <h1 className="text-center text-2xl font-extrabold text-black bg-white p-2">
        chat page
      </h1>
      <div className="flex w-full flex-1 overflow-hidden">
        <SideBar />
        <ChatBar />
      </div>
    </div>
  );
}
