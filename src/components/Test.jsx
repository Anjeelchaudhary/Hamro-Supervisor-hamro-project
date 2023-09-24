import axios from "axios"
import { useState } from "react"


const [user,setUser] = useState({
    password: "pradip99",
    email: "pradip@mail.com"
})

async function getUser() {

    const res = await axios.post('http://localhost:3000/user/login', user).then(data => {
        console.log(data)
    
        setAccessToken(data.data.token)
        setUser(data.data.user)
    })
}

const onSubmit = () => {

    getUser()
}