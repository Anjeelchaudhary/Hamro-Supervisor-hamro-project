import React, { useState } from 'react'
import TextArea from '../../components/TextArea'
import { Link, Outlet } from 'react-router-dom'
import { PageRoutes } from '../../enum/routes.enum'
const ProjectForm = () => {
    const [addInfo, setAddInfo] = useState({
        projectName : '',
        projectDescription : ''
    })

    const changeInfo = (e) =>{
        const {name, value} = e.target
        setAddInfo({...addInfo, [name]:value})
        console.log(addInfo)
    }

    return (
        <div className=' md:z-40 md:w-full'>
            <div className='overflow-scroll scrollbar-none text-white items-center'>
                <div className=' flex flex-col items-center justify-center '>
                    {/* <h2>Add Project</h2> */}

                    <div className=''>
                        <div className=' md:h-[40px] md:w-[40px] rounded-[50%] overflow-hidden cursor-pointer'>
                            <img src='users.png' className='object-cover md:h-[40px] md:w-[40px]  ' />
                        </div>
                    </div>

                </div>

                <div className='flex flex-col justify-center items-center py-[30px]'>
                    <div className='flex flex-col items-center space-y-3'>
                        <label className='text-black text-[20px]'>Project Name</label>
                        <input 
                            type='text' 
                            name='projectName' 
                            value={addInfo.projectName} 
                            className='rounded-[5px] text-black ml-2 py-2 px-3 md:w-[300px] bg-zinc-300 focus:outline-none' 
                            onChange={changeInfo}
                            />
                    </div>

                </div>

                <div className='px-5'>
                    <TextArea
                        type='text'
                        name='projectDescription' 
                        value={addInfo.projectDescription} 
                        className=' py-[100px] text-black md:w-full border-2 rounded-xl shadow-md focus:outline-none'
                        onChange={changeInfo}
                        />
                </div>
                <div className='flex justify-center items-center'>
                    <button className='bg-blue-700 py-2 px-4 rounded-xl mt-5'>submit</button>
                </div>
            </div>
        </div>
    )
}

export default ProjectForm