import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { apiClient } from '../../api';
import { PageRoutes } from '../../enum/routes.enum';
import { toast } from 'react-hot-toast';

const Invite = () => {
    // const {status,team,user} = useSearchParams()
    const queryParams = new URLSearchParams(window.location.search);
    // console.log(queryParams.get('status'))
    // console.log(queryParams.get('team'))
    // console.log(queryParams.get('user'))
    const status = queryParams.get('status');
    const team = queryParams.get('team')
    const user =   queryParams.get('user')
    const [isLoading,setIsLoading] = useState(true)
    const navigate = useNavigate()
    useEffect(() => {

        async function responseInvite() {
            try {
                const res = await apiClient.post('/email/invite/response',{team,status,user})
                console.log('res ===',res)
                toast.success(`Invite ${status}`)
                navigate(PageRoutes.HOME)
                setIsLoading(false)

                
            } catch (error) {
                console.log('error occured ====',error)
                toast.error('Error Occured..Redirecting')
                setIsLoading(false)
                navigate(PageRoutes.HOME)
            }
        }
        responseInvite()

    },[])

    if(isLoading) {
        return <div>....Loading</div>
    }

  return (
    <div>...redirecting</div>
  )
}

export default Invite