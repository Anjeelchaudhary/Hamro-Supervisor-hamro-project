import { useMutation, useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'
import { get_project } from '../api'

const FriendsActive = () => {

    const [friendData, setFriendData] = useState([])

    const { isLoading, mutate } = useQuery(['friend_active'], get_project, {
        onSuccess: response => {
            setFriendData(response.data)
            console.log(friendData)
        },
        onError: error => {
            console.log(error)
        }
    })
    if (isLoading) {
        <h1>loading...</h1>
    }
    return (
        <div className='overflow-scroll scrollbar-none rounded-2xl border-zinc-400 border shadow-xl'>
            <h1>hello this is anoj</h1>
            {
                // friendData.map((item) => (
                //     <div key={item.id}>
                //         {item.name}
                //     </div>
                // ))
            }
        </div>
    )
}

export default FriendsActive