import React, { useEffect, useState } from 'react'
import TextArea from '../../components/TextArea'
import Input from '../../components/Input'
import { Link, useNavigate } from 'react-router-dom'
import { PageRoutes } from '../../enum/routes.enum'
import { apiClient, project_register, team_register } from '../../api'
import { toast } from 'react-hot-toast'
import { useMutation } from '@tanstack/react-query'

const Info = () => {
  const [info, setInfo] = useState({
    projectName: '',
    teamName: '',
    textDescription: ''
  })
  const [project, setProject] = useState({
    name: '',
    description: '',
    profile: ''
  })
  const [team, setTeam] = useState({
    name: '',
    description: '',
    profile: null
  })


  const navigate = useNavigate()



  const [errors, setErrors] = useState({})
  const [isSubmit, setIsSubmit] = useState(false)

  // const changeHandle = (e) => {
  //   const name = e.target.name
  //   const value = e.target.value
  //   setInfo({ ...info, [name]: value })
  //   // console.log(info)
  // }

  const validate = (values) => {
    let error = {}

    if (values.projectName == "") {
      error.projectName = "project name is required!"
    }
    if (values.teamName == "") {
      error.teamName = "team name is required!"
    }
    if (values.textDescription == '') {
      error.textDescription = "Description is required!"
    }

    return error

  }
  const handleTeamChange = e => {
    const { name, value } = e.target
    setTeam(prev => {
      return {
        ...prev,
        [name]: value
      }
    })
    console.log(e.target.value)
  }

  const handleProjectChange = e => {
    const { name, value } = e.target
    setProject(prev => {
      return {
        ...prev,
        [name]: value
      }
    })
    // console.log(e.target.value)


  }

  // async function registerTeam() {

    const teamRegister= useMutation(['team-register'], team_register, {
      onSuccess: () => {

        console.log(res)
        toast.success('team registered')
      },
      onError: (error) => {
        console.log(error)
        toast.error(' team registration failed')

      }
    })
    if (teamRegister.isLoading) {
      <h1>Loading...</h1>
    }

  // async function registerProject() {
    const projectRegister = useMutation(['project-register'], project_register, {
      onSuccess: () => {
        toast.success(res.data.message)
      },
      onError: (error) => {
        // toast.success('project registered')
        console.log(error)
        toast.error(error.response?.data?.message)
        // toast.error(' project registration failed')
      }
    })
    if (projectRegister.isLoading) {
      <h1>Loading...</h1>
    }
  // }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // console.log(useRegister)
    setErrors(validate(info))
    setIsSubmit(true)

    // console.log(team, project)
    projectRegister.mutate()
    teamRegister.mutate()

  }

  return <>
    <div className=''>
      <div className=' overflow-scroll scrollbar-none h-screen w-full py-5 text-white'>

        <form onSubmit={handleSubmit} className=''>
          <div className='flex flex-col items-center justify-center'>
            <Input
              name='name'
              autoComplete='off'
              value={team.name}
              onChange={handleTeamChange}
              className='bg-zinc-300 text-black focus:outline-none font-semibold md:text-[18px] md:w-[350px]'
              type='text'
              placeholder='Team Name'
            />

            <Input
              name='profile'
              onChange={handleTeamChange}
              autoComplete='off'
              value={team.profile}
              className='bg-zinc-300 text-black focus:outline-none font-semibold md:text-[18px] md:w-[350px]'
              type='file'
              placeholder='Team profile'
            />

            <Input
              name='name'
              autoComplete='off'
              value={project.name}
              onChange={handleProjectChange}
              className='bg-zinc-300 text-black focus:outline-none font-semibold md:text-[18px] md:w-[350px]'
              type='text'
              placeholder='Project Name'
            />

          </div>
          <div className='md:px-[55px]' name='description' value={project.description} onChange={handleProjectChange}>
            <TextArea className='w-full text-black' cols='2' rows='2' />
          </div>

          <div className='flex items-center justify-center py-5'>
            {/* <Link to={PageRoutes.PROJECT}> */}
            <button
              type="submit"
              data-te-ripple-init
              data-te-ripple-color="light"
              class="inline-block rounded bg-[#3B71CA] md:px-[70px] mb-20 text-xs py-2 font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_#3b71ca] transition duration-150 ease-in-out hover:bg-primary-600 hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:bg-primary-600 focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:outline-none focus:ring-0 active:bg-primary-700 active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] dark:shadow-[0_4px_9px_-4px_rgba(59,113,202,0.5)] dark:hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)]">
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