import React, { useState } from 'react'
import TextArea from '../../components/TextArea'
import { Link, Outlet } from 'react-router-dom'
import { PageRoutes } from '../../enum/routes.enum'
const TeamForm = () => {
    const [addInfo, setAddInfo] = useState(true)

    return (
        <div>
            <div>
                <div className='overflow-scroll scrollbar-none md:w-full md:h-screen py-6 px-10 text-white mb-16'>
                    <div className=' flex flex-col items-center justify-center '>
                        <h2>Add Team</h2>

                        <div className=''>
                            <div className=' md:h-[60px] md:w-[60px] rounded-[50%] overflow-hidden ml-[25%]'>
                                <img src='users.png' className='object-cover md:h-[40px] md:w-[40px]  ' />
                            </div>
                            <div className='text-[20px] py-4 text-black'>
                                Team Name
                            </div>

                        </div>
                        <Link to={PageRoutes.INFO}>
                            <div className='text-white px-[190px] bg-[#222] py-2'>
                                <button className='uppercase'>{addInfo ? 'Add Info' : 'Edit Info'}</button>
                            </div>
                        </Link>
                    </div>

                    <div className='flex flex-col justify-center items-center py-[30px]'>
                        <div>
                            <label className='text-black text-[20px]'>Project Name -</label>
                            <input className='rounded-[5px] text-black ml-2 py-2 md:w-[300px] bg-zinc-300 focus:outline-none' />
                        </div>

                    </div>
                    <div className='flex flex-col justify-center items-center py-[30px]'>
                        <div>
                            <label className='text-black text-[20px]'>Team Name -</label>
                            <input className='rounded-[5px] text-black ml-2 py-2 md:w-[300px] bg-zinc-300 focus:outline-none' />
                        </div>

                    </div>


                    <div className='px-[20px] mb-20'>
                        <div className=' py-[100px] md:w-full border-2 rounded-xl shadow-md'>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default TeamForm