import { useState } from "react"
import ProjectForm from "./ProjectForm"
import TeamForm from "./TeamForm"
import Button from "../../components/Button"
import useAuth from "../../hooks/useAuth"
import ProjectInfo from "./ProjectInfo"
import TeamInfo from "./TeamInfo"


const Project = () => {
  const [selected, setIsSelected] = useState('')
  const { team, project } = useAuth()
  console.log('team', team, project)
  return <>
    <div className=''>
      {/* <Outlet/> */}


      {
        !team &&
        <Button label='Add Team' onClick={() => setIsSelected('team')} />

      }
      {
        !project &&
        <Button label='Add Project' onClick={() => setIsSelected('project')} />


      }
      <div className="flex justify-center space-x-3 items-center">
        <ProjectInfo project={project} />
        <TeamInfo team={team} />

      </div>


      {
        selected === 'project' && <ProjectForm />
      }
      {
        selected === 'team' && <TeamForm />

      }

    </div>

  </>

}

export default Project