import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import Logout from "@/components/Logout"

export default async function Private() {
  const session = await getServerSession(authOptions)

  if (session) 

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="flex flex-col items-center">
        <div>Accessing Private page</div>
        <h1 className="text-2xl font-bold">
          Welcome, {session.user?.name ?? session.user?.email}
        </h1>
        <Logout />
      </div>
    </div>

  )
}
