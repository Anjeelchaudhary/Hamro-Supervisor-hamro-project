import { Link, Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import { PageRoutes } from "../enum/routes.enum"

const StudentNav = ({onClick,...props}) =>{

    return <>
    
    <div className='pl-12 pt-10 pb-[25px] pr-[120px] ml-[150px] m-[35px] bg-black overflow-hidden rounded-2xl mt-[50px]'>
        <div className=' h-[100px] w-[100px] ml-5 rounded-[50%] overflow-hidden'>
          <img src='hamro.png' className='object-cover'/>
        </div>
      <div className='text-white pt-4 pl-9 pb-[90px] text-[18px]'>
        <ul>
        <Link to={PageRoutes.HOME}>
            <Navbar label='Home'/>
        </Link>
        <Link to={PageRoutes.PROJECT}>
            <Navbar label='Project'/>
        </Link>
      
        <Link to={PageRoutes.NOTIFICATION}>
            <Navbar label='Notification'/>
        </Link>
        <Link>
            <Navbar label='Setting'/>
        </Link>

        <Link to={PageRoutes.FREETIME}>
            <Navbar label='FreeTime'/>
        </Link>
       
        {/* <Link  className='text-[16px] mt-[100px]'> */}
           <div {...props} className='pt-[100px] text-blue-500 cursor-pointer' onClick={onClick}>Logout</div>
        {/* </Link> */}
        </ul>
      </div>
      {/* <Outlet/> */}
  </div>

    </>
}

export default StudentNav