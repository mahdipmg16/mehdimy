"use server"

import db from "@/lib/db"

async function GetAllUsers () {
    const users = await db.users.findMany ({
        select:{
            id:true,
            firstName:true,
            lastName:true,
            mobile:true
        }
    })
    return users
}

export default GetAllUsers


export async function GetAllUsersById(id:string) {
    const user = await db.users.findUnique({
        where: { id }
    })
    return user
}
