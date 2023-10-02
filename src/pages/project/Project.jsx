import { useState } from "react"
import ProjectForm from "./ProjectForm"
import TeamForm from "./TeamForm"
import Button from "../../components/Button"
import useAuth from "../../hooks/useAuth"
import ProjectInfo from "./ProjectInfo"
import TeamInfo from "./TeamInfo"
import { Link } from "react-router-dom"
import { PageRoutes } from "../../enum/routes.enum"


const Project = () => {
  const [selected, setIsSelected] = useState('')
  const [visible, setVisible] = useState(true)
  const { team, project } = useAuth()
  console.log('team', team, project)

  const clickProject = () =>{
    setIsSelected('project')
    setVisible(false)
  }
  return <>
    <div className=''>
      {/* <Outlet/> */}

      <div className="flex space-x-16 pr-5">
        <div className="md:w-1/2 items-center flex justify-center shadow-2xl m-5 md:h-[530px] rounded-2xl">
          <Link to={PageRoutes.TEAM_FORM}>
            {
              !team &&
              <button onClick={() => setIsSelected('project')} className="bg-blue-600 px-3 text-white rounded-lg py-2">Add Team</button>
            }
          </Link>

        </div>

        <div className="md:w-1/2 items-center flex justify-center shadow-2xl m-5 md:h-[530px] rounded-2xl">
          <Link to={PageRoutes.PROJECT_FORM}>
            {
              !project &&
              <button onClick={ clickProject} className={`${visible ? '' : 'visible'}bg-blue-600 px-3 text-white rounded-lg py-2 fixed`}>Add Project</button>
            }
          </Link>
          {
            selected === 'project' && <ProjectForm />
          }

        </div>

      </div>

      <div className="flex justify-center space-x-5 items-center">
        <ProjectInfo project={project} />
        <TeamInfo team={team} />


        {
          selected === 'team' && <TeamForm />

        }
      </div>


    </div>

  </>

}

export default Project