"use server"

import db from "@/lib/db"


export async function GetAllUsers () {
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


export async function GetAllUsersById(id:string) {
    const user = await db.users.findUnique({
        where: { id }
    })
    return user
}
