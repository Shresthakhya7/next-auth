import Login from "@/components/Login"
import Logout from "@/components/Logout"
import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"


export default async function Public() {
    const session = await getServerSession(authOptions)

    if (session)
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="flex flex-col items-center">
                    <h1 className="text-2xl font-bold">
                        Welcome, {session.user?.name ?? session.user?.email}
                    </h1>
                    <Logout />
                </div>
            </div>

        )
    return (
        <div className="flex items-center justify-center h-screen">
            <div className="flex flex-col items-center">
                <h1 className="text-2xl font-bold">
                    Accessing Public Page        </h1>
                <Login />
            </div>
        </div>
    )

}
