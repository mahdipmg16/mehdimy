import GetAllUsers from "@/actions/user"
import Link from "next/link"


async function UsersPage() {

    const users=await GetAllUsers ()


    return (
<div className="bg-blue-500 rounded-xl shadow-lg max-w-[600px] mx-auto my-12 p-5">
            <h1 className="text-center pb-3 font-bold text-xl">users List</h1>
            <table className="w-full text-center">

                <thead>

                    <tr className="border">
                        <th className="border">ferstname</th>
                        <th className="border">lastname</th>
                        <th>mobile</th>
                        <th>tools</th>
                    </tr>

                </thead>

                <tbody>
                    {users.map(user => (
                        <tr key={user.id} className="border">
                            <td className="border">{user.firstName}</td>
                            <td className="border">{user.lastName}</td>
                            <td className="border">{user.mobile}</td>
                            <td className="border">
                               <Link href={`/users/${user.id}`}>edit</Link>
                            </td>
                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    )
}
export default UsersPage