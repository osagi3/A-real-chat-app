"use client";

import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import Image from "next/image";
import photo2 from "./photo-feed/photos/photo2.jpg";

export default function Home() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const router = useRouter();

  const handleLogin = async (userType: string) => {
    const email = userType === "man" ? "man@test.com" : "woman@test.com";
    const password = "password123";

    console.log(`Attempting login for ${userType} with email: ${email}...`);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        alert("Login error: " + error.message);
      } else {
        console.log("Login successful!", data);
        router.push("/chat");
      }
    } catch (err) {
      console.error("Unexpected error during login:", err);
    }
  };

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <Image
        src={photo2}
        alt="background image"
        fill
        className="object-cover -z-10"
        priority
      />
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start border p-16 rounded-lg bg-indigo-600 border-red-400">
        <p className="text-white">Welcome back!</p>
        <button
          type="button"
          className="bg-white text-black px-4 py-2 rounded shadow hover:bg-gray-200"
          onClick={() => handleLogin("man")}
        >
          Log in as Man
        </button>
        <button
          type="button"
          className="bg-white text-black px-4 py-2 rounded shadow hover:bg-gray-200"
          onClick={() => handleLogin("woman")}
        >
          Log in as Woman
        </button>
      </main>
    </div>
  );
}
