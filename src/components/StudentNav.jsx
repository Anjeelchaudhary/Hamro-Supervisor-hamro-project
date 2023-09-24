import { Link, Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import { PageRoutes } from "../enum/routes.enum"
import { AiFillHome, AiFillSetting } from 'react-icons/ai'
import { GoProject } from 'react-icons/go'
import { MdOutlineNotificationsNone } from 'react-icons/md'
import { WiTime4 } from 'react-icons/wi'

const StudentNav = ({ onClick, ...props }) => {

    return <>

        <div className='flex flex-col overflow-hidden bg-slate-800 py-14 px-5'>
            <div className=' h-[110px] w-[110px] ml-5 rounded-[50%] overflow-hidden'>
                <img src='hamro.png' className='object-cover' />
            </div>
            <div className='text-white p-5 pb-[10px]'>
                <ul className="flex flex-col">
                    <Link to={PageRoutes.STUDENT_HOME} className="items-center">
                        <div className=" group flex text-center text-white cursor-pointer w-full space-x-2 hover:text-blue-600">
                            <AiFillHome size={20} className="mt-7 group-hover:text-blue-600" />
                            <Navbar label='Home' />
                        </div>
                    </Link>
                    <Link to={PageRoutes.STUDENT_PROJECT} className="flex items-center space-x-2">
                        <div className="group flex text-center text-white cursor-pointer w-full space-x-2 hover:text-blue-600">
                            <GoProject size={20} className="mt-7 text-white group-hover:text-blue-600" />
                            <Navbar label='Project' />
                        </div>
                    </Link>

                    <Link to={PageRoutes.STUDENT_NOTIFICATION} className="flex items-center space-x-1">
                        <div className="group flex text-center text-white cursor-pointer w-full space-x-2 hover:text-blue-600">
                            <MdOutlineNotificationsNone size={25} className="mt-7 text-white group-hover:text-blue-600" />
                            <Navbar label='Notification' />
                        </div>
                    </Link>
                    <Link to={PageRoutes.STUDENT_SETTING} className="flex items-center space-x-2">
                        <div className="group flex text-center text-white cursor-pointer w-full space-x-2 hover:text-blue-600">
                            <AiFillSetting size={25} className="mt-7 text-white group-hover:text-blue-600" />
                            <Navbar label='Setting' />
                        </div>
                    </Link>

                    <Link to={PageRoutes.STUDENT_FREETIME} className="flex items-center space-x-2">
                        <div className="group flex text-center text-white cursor-pointer w-full space-x-2 hover:text-blue-600">
                            <WiTime4 size={25} className="mt-7 text-white group-hover:text-blue-600" />
                            <Navbar label='FreeTime' />
                        </div>
                    </Link>

                    {/* <Link  className='text-[16px] mt-[100px]'> */}
                    <div {...props} className=' mt-9 text-blue-500 cursor-pointer pl-6 font-bold' onClick={onClick}>Logout</div>
                    {/* </Link> */}
                </ul>
            </div>
            {/* <Outlet/> */}
        </div>

    </>
}

export default StudentNav