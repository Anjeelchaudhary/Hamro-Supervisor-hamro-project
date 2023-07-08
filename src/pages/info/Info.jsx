import React, { useEffect, useState } from 'react'
import TextArea from '../../components/TextArea'
import Input from '../../components/Input'
import { Link, useNavigate } from 'react-router-dom'
import { PageRoutes } from '../../enum/routes.enum'
import { apiClient } from '../../api'
import { toast } from 'react-hot-toast'

const Info = () => {
    const [info, setInfo] = useState({
        projectName : '',
        teamName : '',
        textDescription : ''
    })
    const [project,setProject] = useState({
      name: '',
      description: '',
      profile: ''
    })
    const [team,setTeam] = useState({
      name: '',
      description: '',	
      profile: null
    })


    const navigate = useNavigate()

    

    const [errors, setErrors] = useState({})
    const [isSubmit, setIsSubmit] = useState(false)

  

  
    const changeHandle = (e) =>{
        const name = e.target.name
        const value = e.target.value
        setInfo({...info, [name] : value})
        console.log(info)
    }

    
    const validate = (values) =>{
        let error = {}

        if(values.projectName == ""){
          error.projectName = "project name is required!"
        }
        if(values.teamName == ""){
          error.teamName = "team name is required!"
        }
       
        return error
        
    }
    const handleTeamChange = e => {
       const {name,value} = e.target
       setTeam(prev => {
          return {
             ...prev,
             [name]: value
            }
         })
         console.log(e.target.value)
    }

    const handleProjectChange = e => {
      const {name,value} = e.target
      setProject(prev => {
         return {
            ...prev,
            [name]: value
           }
        })
        console.log(e.target.value)


    }

    async function registerTeam() {
      try {
        const res = await apiClient.post('/team/register', team)
        console.log(res)
        toast.success('team registered')
      } catch (error) {
        console.log(error)
        toast.error(' team registration failed')
        
      }
    }

    async function registerProject() {
      try {
        const res = await apiClient.post('/project/create', project)
        console.log(res)
        toast.success(res.data.message)
        // toast.success('project registered')
      } catch (error) {
        console.log(error)
        toast.error(error.response?.data?.message)
        // toast.error(' project registration failed')
        
      }
    }

    const handleSubmit =  async (e) =>{
      e.preventDefault()
      // console.log(useRegister)
      setErrors(validate(info))
      setIsSubmit(true)

      console.log(team,project)
      registerProject();
      registerTeam();

    }
  
  return <>
   <div className='pr-[210px] pl-[480px] '>
    <div className='bg-black overflow-scroll w-full py-6 text-white mt-[-645px] rounded-3xl'>
      
    <form onSubmit={handleSubmit} className=''>
       <div className='flex flex-col items-center justify-center'>
        <Input  name='name' autoComplete='off' value={team.name} onChange={handleTeamChange} className='bg-white text-black font-semibold text-[18px] w-[350px]' type='text' placeholder='Team Name'/>
        {/* <Input  name='description' autoComplete='off' value={team.description} 
        onChange={handleTeamChange} className='bg-white text-black font-semibold text-[18px] w-[350px]' type='text' placeholder='Team description'/> */}
        <Input  name='profile'
      onChange={handleTeamChange}
        autoComplete='off' value={team.profile}  className='bg-white text-black font-semibold text-[18px] w-[350px]' type='file' placeholder='Team profile'/>
        
      <Input  name='name' autoComplete='off' value={project.name} onChange={handleProjectChange} className='bg-white text-black font-semibold text-[18px] w-[350px]' type='text' placeholder='Project Name'/>        
        </div> 
        <div className='px-[80px]' name='description' value={project.description} onChange={handleProjectChange}>
        <TextArea className='w-full' cols='2' rows='2'/>
        </div>   

        <div className='flex items-center justify-center py-5'>
        {/* <Link to={PageRoutes.PROJECT}> */}
        <button
         type="submit"
         data-te-ripple-init
         data-te-ripple-color="light"
         class="inline-block rounded bg-[#3B71CA] px-[70px] pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_#3b71ca] transition duration-150 ease-in-out hover:bg-primary-600 hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:bg-primary-600 focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:outline-none focus:ring-0 active:bg-primary-700 active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] dark:shadow-[0_4px_9px_-4px_rgba(59,113,202,0.5)] dark:hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)]">
         submit
        </button>
        {/* </Link> */}
        </div>  
     </form>
  </div>
  </div>
  </>
}

export default Info