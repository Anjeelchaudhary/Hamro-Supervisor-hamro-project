import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'
import { PageRoutes } from '../../enum/routes.enum'


const Admin = () => {
    const navigate = useNavigate()
    const [selectedSupervisor, setSelectedSupervisor] = useState([
        { id: 1, supervisor: '' },
        { id: 2, supervisor: '' },
        { id: 3, supervisor: '' },
        { id: 4, supervisor: '' },
        { id: 5, supervisor: '' },
        { id: 6, supervisor: '' }
    ]);

    const handleLogOut = () => {
        console.log("clear")
        sessionStorage.removeItem('token')
        localStorage.removeItem('token')
        sessionStorage.clear()
        localStorage.clear()
        navigate(PageRoutes.LOGIN)
    }

    const handleSupervisorChange = (rowId, supervisor) => {
        setSelectedSupervisor(prevState => {
            return prevState.map(item => {
                if (item.id === rowId) {
                    return { ...item, supervisor };
                }
                return item;
            });
        });
    };

    return <>
        <section className='md:h-[100vh] md:w-auto bg-white pt-4'>
            <div className='text-white p-2 pl-9 rounded-[50px] md:text-[18px] font-semibold flex justify-between bg-zinc-700 mx-20'>
                <div className=' h-[80px] w-[80px] ml-10 rounded-[50%] overflow-hidden'>
                    <img src='hamro.png' className='object-cover' />
                </div>
                <div className='flex md:ml-[-20px]'>
                </div>
                <div className='text-blue-500 cursor-pointer md:mr-[100px] mt-3 mb-4 flex justify-center items-center' onClick={handleLogOut}>Logout</div>
            </div>

            <div className='bg-zinc-700 mt-3 text-white mx-20'>
                <div className="rounded-sm mt-2">
                    <table className="md:w-full color-black text-white">
                        <thead className="bg-gray-900 border-gray-900">
                            <tr className="">
                                <th className="p-3 text-sm font-semibold tracking-wide text-left">Serial Number</th>
                                <th className="p-3 text-sm font-semibold tracking-wide text-left">Project Name</th>
                                <th className="p-3 text-sm font-semibold tracking-wide text-left">Team Name</th>
                                <th className="p-3 text-sm font-semibold tracking-wide text-left">Assign Supervisor</th>
                            </tr>
                        </thead>
                        <tbody className='text-white'>
                            <tr>
                                <td className="p-3 text-sm ">1</td>
                                <td className="p-3 text-sm">Project name 1</td>
                                <td className="p-3 text-sm">
                                    <select className="bg-black border-b border-gray-500 focus:outline-none"
                                        value={selectedSupervisor[0].supervisor}
                                        onChange={(e) => handleSupervisorChange(1, e.target.value)}
                                    >
                                        <option value="">Select Supervisor</option>
                                        <option value="supervisor1">Supervisor 1</option>
                                        <option value="supervisor2">Supervisor 2</option>
                                        <option value="supervisor3">Supervisor 3</option>
                                        <option value="supervisor4">Supervisor 4</option>
                                        <option value="supervisor5">Supervisor 5</option>
                                        <option value="supervisor6">Supervisor 6</option>
                                    </select>
                                </td>
                            </tr>
                        </tbody>
                        <tbody>
                            <tr>
                                <td className="p-3 text-sm ">2</td>
                                <td className="p-3 text-sm ">Project name 2</td>
                                <td className="p-3 text-sm ">
                                    <select className=" bg-black border-b border-gray-500 focus:outline-none"
                                        value={selectedSupervisor[1].supervisor}
                                        onChange={(e) => handleSupervisorChange(2, e.target.value)}
                                    >
                                        <option value="">Select Supervisor</option>
                                        <option value="supervisor1">Supervisor 1</option>
                                        <option value="supervisor2">Supervisor 2</option>
                                        <option value="supervisor3">Supervisor 3</option>
                                        <option value="supervisor4">Supervisor 4</option>
                                        <option value="supervisor5">Supervisor 5</option>
                                        <option value="supervisor6">Supervisor 6</option>
                                    </select>
                                </td>
                            </tr>
                        </tbody>
                        <tbody>
                            <tr>
                                <td className="p-3 text-sm ">3</td>
                                <td className="p-3 text-sm ">Project name 3</td>
                                <td className="p-3 text-sm ">
                                    <select className=" bg-black border-b border-gray-500 focus:outline-none"
                                        value={selectedSupervisor[2].supervisor}
                                        onChange={(e) => handleSupervisorChange(3, e.target.value)}
                                    >
                                        <option value="">Select Supervisor</option>
                                        <option value="supervisor1">Supervisor 1</option>
                                        <option value="supervisor2">Supervisor 2</option>
                                        <option value="supervisor3">Supervisor 3</option>
                                        <option value="supervisor4">Supervisor 4</option>
                                        <option value="supervisor5">Supervisor 5</option>
                                        <option value="supervisor6">Supervisor 6</option>
                                    </select>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                </div>
            </div>

        </section>

    </>
}

export default Admin
