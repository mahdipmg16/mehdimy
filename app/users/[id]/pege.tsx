import { GetAllUsersById } from "@/actions/user";

interface IParams {
    params: Promise<{ id: string }>
}


async function EditUser({ params }: IParams) {
const { id } = await params;
const user =await GetAllUsersById(id);

console.log(user);

    return (
        <div className="bg-blue-500 rounded-xl shadow-lg max-w-[600px] mx-auto my-12 p-5">
            <h1 className="font-bold text-xl">Update this users ({id})</h1>
        </div>
    )
}
export default EditUser