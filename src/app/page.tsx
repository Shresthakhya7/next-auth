"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import Login from "../components/Login";
import Logout from "../components/Logout";

export default function Home() {
  const { data: session } = useSession();
  const [counter, setCounter] = useState(0);

  if (!session) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Login />
      </div>
    );
  }

  console.log(session.accessToken)

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-2xl font-bold">
        Welcome, {session.user?.name ?? session.user?.email}
      </h1>

      <div className="flex gap-2">
        <button
          onClick={() => setCounter(counter + 1)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Increment
        </button>
        <span className="px-2 py-2 border rounded">{counter}</span>
      </div>

      <Logout />
    </div>
  );
}
