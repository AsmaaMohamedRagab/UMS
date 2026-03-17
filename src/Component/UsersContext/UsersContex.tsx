import axios from "axios";
import { createContext, useState, type ReactNode } from "react";


interface User {
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    birthDate: string,
    id: number,
    image: string,
    gender?: string
}
interface userContextType {
    users: User[] | null,
    femaleUsers:User[],
    maleUsers:User[],
    getUsers: () => void
}
export const UsersContext = createContext<userContextType | null>(null)

interface UserContextProvProps {
    children: ReactNode
}

export default function UserContextProvider({ children }: UserContextProvProps) {
    let [users, setUsers] = useState<User[]>([])
    let [femaleUsers, setfemaleUsers] = useState<User[]>([])
    let [maleUsers, setmaleUsers] = useState<User[]>([])
    let getUsers = async () => {
        try {
            let response = await axios.get("https://dummyjson.com/users")
            console.log(response)
            setUsers(response?.data.users || null)
            setfemaleUsers(users?.filter((user:any)=>user.gender=="female"))
            setmaleUsers(users?.filter((user:any)=>user.gender=="male"))
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <UsersContext.Provider value={{ users,femaleUsers,maleUsers ,getUsers }}>{children}</UsersContext.Provider>
    )

}