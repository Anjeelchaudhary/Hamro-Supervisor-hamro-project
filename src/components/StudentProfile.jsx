import { useEffect, useState } from "react"
import useAuth from "../hooks/useAuth"
import { apiClient } from "../api"



const StudentProfile = () =>{
// const {project,team} = useAuth()
const [team,setTeam] = useState({})
const [project,setProject] = useState({})
async function getTeam(){
  try {
    const res = await apiClient.get('/user/getTeam')
    console.log(res.data)
    setTeam(res.data.team)
    setProject(res.data.project[0])
    
  } catch (error) {
    console.log(error)
    
  }
}
useEffect(()=>{
  getTeam()

  console.log('gettin team')
},[])
    return <>
    
    <div className='flex justify-between w-full bg-black max-h-20 mt-5 items-center rounded-3xl mr-[150px]'>
     <div className='pl-[5%] flex'>
        <div className='bg-[#222] h-[40px] w-[40px] rounded-[50%] overflow-hidden'>
          <img src='users.png'alt="/" className='object-cover h-[40px] w-[40px]  '/>
        </div>
        <div className='pl-4'>
          <h3 className='text-white'>{project?.name == undefined ? "No Project!" : project?.name} </h3> 
          <p className='text-[#7b7b7b] text-[12px]'>{team?.name == undefined ? "No team!" : team?.name}</p>
        </div>
     </div>
     <div className='pr-[10%] overflow-hidden'>
       <h1 className='text-white py-2 font-sans text-3xl animate-to-up'><span className='text-4xl text-[#4863A0]'>H</span>amro<span className='text-4xl text-[#4863A0]'> S</span>upervisor</h1>
     </div>
     </div>
    
    </>
}

export default StudentProfile