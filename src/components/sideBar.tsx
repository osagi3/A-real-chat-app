"use client";
import { supabase } from "@/utils/supabase";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function SideBar() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string>("Loading...");

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        console.error("error fetching user:", error);
        setUserEmail("Not logged in");
        router.push("/");
      } else {
        setUserEmail(user.email || "No email found");
      }
    };
    fetchUser();
  }, [router]);

  const handleLogOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("error", error.message);
    } else {
      router.push("/");
    }
  };
  return (
    <div className="flex-col  px-6 pb-6 flex gap-6 border border-red-700 rounded-lg justify-between  h-full w-64">
      <div className="flex flex-col gap-4 mt-4">
        <div className=" w-full border py-1 px-4 rounded-lg border-red-700 bg-red-700 font-medium text-white text-center truncate">
          {userEmail}
        </div>
      </div>

      <div className="flex flex-col mt-auto">
        <button
          onClick={handleLogOut}
          className=" w-full border py-1 px-4 rounded-lg border-red-700 bg-red-700 font-medium text-white"
        >
          Log out
        </button>
      </div>
    </div>
  );
}
