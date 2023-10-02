import React from 'react'
import useAuth from '../../hooks/useAuth'

const TeamInfo = ({ team }) => {
    const { getProject } = useAuth()
    console.log(team)

    if (getProject.isLoading) {
        return <div>
            ...loading
        </div>
    }
    return (
        <div>
            <div>
                <h2>TeamInfo</h2>
                <h3>{team?.name}</h3>
                <h3>{team?.description}</h3>
                <h3>{team?.supervisor.name}</h3>

            </div>
        </div>
    )
}

export default TeamInfo