import { NavLink, Link, Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import { PageRoutes } from "../enum/routes.enum"
import { AiFillHome, AiFillSetting } from 'react-icons/ai'
import { GoProject } from 'react-icons/go'
import { MdOutlineNotificationsNone } from 'react-icons/md'
import { WiTime4 } from 'react-icons/wi'

const StudentNav = ({ onClick, ...props }) => {

    return <>

        <div className='flex flex-col overflow-hidden bg-slate-800 py-16 md:h-screen px-9'>
            <NavLink>
                <div className=' md:h-[110px] md:w-[110px] ml-5 rounded-[50%] overflow-hidden'>
                    <img src='hamro.png' className='object-cover' />
                </div>
            </NavLink>
            <div className='text-white p-5 pb-[10px]'>
                <ul className="flex flex-col">
                    <NavLink to={PageRoutes.STUDENT_DASHBOARD}
                        className={({ isActive }) =>
                            `${isActive ? "text-blue-600" : "text-white"} flex items-center space-x-2 hover:text-blue-600`}>
                        <div className=" flex text-center cursor-pointer md:w-full space-x-2">
                            <GoProject size={20} className="mt-7" />
                            <Navbar label='Home' />
                        </div>
                    </NavLink>

                    <NavLink to={PageRoutes.STUDENT_PROJECT}
                        className={({ isActive }) =>
                            `${isActive ? "text-blue-600" : "text-white"} flex items-center space-x-2 hover:text-blue-600`}>
                        <div className=" flex text-center cursor-pointer md:w-full space-x-2">
                            <GoProject size={20} className="mt-7" />
                            <Navbar label='Project' />
                        </div>
                    </NavLink>

                    <NavLink to={PageRoutes.STUDENT_NOTIFICATION} className={({ isActive }) =>
                        `${isActive ? "text-blue-600" : "text-white"} flex items-center space-x-1 hover:text-blue-600`}>
                        <div className=" flex text-center cursor-pointer md:w-full space-x-1">
                            <MdOutlineNotificationsNone size={25} className="mt-7" />
                            <Navbar label='Notification' />
                        </div>
                    </NavLink>
                    <NavLink to={PageRoutes.STUDENT_SETTING} className={({ isActive }) =>
                        `${isActive ? "text-blue-600" : "text-white"} flex items-center space-x-2 hover:text-blue-600`}>
                        <div className=" flex text-center cursor-pointer md:w-full space-x-2">
                            <AiFillSetting size={25} className="mt-7" />
                            <Navbar label='Setting' />
                        </div>
                    </NavLink>

                    <NavLink to={PageRoutes.STUDENT_FREETIME} className={({ isActive }) =>
                        `${isActive ? "text-blue-600" : "text-white"} flex items-center space-x-2 hover:text-blue-600`}>
                        <div className=" flex text-center cursor-pointer md:w-full space-x-2">
                            <WiTime4 size={25} className="mt-7" />
                            <Navbar label='FreeTime' />
                        </div>
                    </NavLink>


                    {/* <NavLink  className='text-[16px] mt-[100px]'> */}
                    <div {...props} className=' mt-9 text-blue-500 cursor-pointer pl-6 font-bold' onClick={onClick}>Logout</div>
                    {/* </NavLink> */}
                </ul>
            </div>
            {/* <Outlet/> */}
        </div>

    </>
}

export default StudentNav