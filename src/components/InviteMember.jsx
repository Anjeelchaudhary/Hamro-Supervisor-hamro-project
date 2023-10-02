import React, { useState } from 'react'
import { apiClient } from '../api'
import { toast } from 'react-hot-toast'

const InviteMember = () => {
  const [isInvite, setIsInvite] = useState(false)

  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')

  const handleInvite = async () => {
    try {
      const res = await apiClient.post('/email/invite', { email, role })
      console.log('res', res)
      toast.success(res.data?.message)
      setIsInvite(false)
    } catch (error) {
      console.log('error', error)
      toast.error(error.response.data?.message)

    }
  }
  return (
    <>    <div className='flex mt-8 items-center'>
      <div className='md:h-[30px] md:w-[30px] flex items-center justify-center rounded-[50%] bg-[#4863A0] hover:cursor-pointer'>
        <div className=' md:h-[20px] md:w-[20px] rounded-[50%] overflow-hidden text-white'>
          <img src='plus1.png' className='object-cover' />
        </div>
      </div>
      <div onClick={() => setIsInvite(true)} className='px-6 text-blue-800 font-semibold overflow-hidden cursor-pointer hover:opacity-70'>
        <h2 className=' animate-to-up text-[20px]'>invite new team member</h2>
      </div>
    </div>

      {
        isInvite &&

        <form>
          <div className='flex items-center justify-between mt-2 space-x-2'>
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} className='px-2 rounded-md text-black bg-zinc-300 focus:outline-none py-1' placeholder='email' />
            <input value={role} onChange={(e) => setRole(e.target.value)} type="text" className=' px-2 rounded-md text-black bg-zinc-300 focus:outline-none py-1' placeholder='role' />
            <div className='ml-5'>
              <button onClick={handleInvite} className='bg-blue-800 text-white px-3 rounded-xl py-1 hover:opacity-70'>Invite</button>
            </div>
          </div>
        </form>

      }

    </>




  )
}

export default InviteMember