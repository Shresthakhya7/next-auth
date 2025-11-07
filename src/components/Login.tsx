"use client"

import { signIn } from "next-auth/react"

export default function Login() {
  return (
    <button
      onClick={() => signIn("keycloak", { callbackUrl: "/" })}
      className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer"
    >
      Sign in with Keycloak
    </button>
  )
}
