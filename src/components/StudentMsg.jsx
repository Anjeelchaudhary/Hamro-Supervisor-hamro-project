import React from 'react'
import { AiOutlineSend } from 'react-icons/ai'
import { ImCross} from 'react-icons/im'

const StudentMsg = ({ userInfo, setHideMsgDiv, hideMsgDiv }) => {

    const hiddenMsgDiv = () =>{
        setHideMsgDiv(true)
      }
    return (
        <div className={`${hideMsgDiv ? "hidden" : "visible"}`}>
            <div className='overflow-scroll scrollbar-none text-white rounded-2xl border-zinc-400 border shadow-xl'>
                <div className='flex space-x-14 shadow-md py-2'>
                    <div className="flex items-center pl-2 space-x-5">
                        <div className='md:h-[35px] md:w-[35px] rounded-[50%]'>
                            <img src={userInfo.profile} className='object-cover md:h-[40px] md:w-[40px]  ' />
                        </div>

                        <div className="flex flex-col justify-center items-center text-green-800">
                            {/* userinfo.name */}
                            <h2 className='text-center '>team name</h2>
                            {/* userinfo.email */}
                            <p className='text-[13px]'>email</p>
                        </div>
                    </div>
                    <div className=' flex items-center'>
                        <div className='flex items-center justify-center md:h-[28px] md:w-[30px] rounded-[50%] overflow-hidden text-gray-600 m-[10px] hover:cursor-pointer'>
                            <img src='audio.png' className='object-cover md:h-[20px] md:w-[20px]  ' />
                        </div>
                        <div className='flex items-center justify-center md:h-[28px] md:w-[30px] rounded-[50%] overflow-hidden text-gray-600 m-[10px] hover:cursor-pointer'>
                            <img src='video.png' className='object-cover md:h-[20px] md:w-[20px]  ' />
                        </div>
                        <div className='flex items-center justify-center md:h-[28px] md:w-[30px] rounded-[50%] overflow-hidden text-gray-600 m-[10px] hover:cursor-pointer'>
                            <img src='dots.png' className='object-cover md:h-[20px] md:w-[20px]  ' />
                        </div>
                        <div className='flex items-center justify-center md:h-[28px] md:w-[30px] rounded-[50%] overflow-hidden text-gray-600 mr-[10px] hover:cursor-pointer'
                        onClick={hiddenMsgDiv}>
                            <ImCross/>
                        </div>
                    </div>
                </div>
                <div className="md:h-[500px] text-[20px] text-black">
                    message
                </div>
                <form>
                    <div className="flex w-full bg-zinc-300 items-center">
                        <input type="text" placeholder="text" className="bg-zinc-300 md:w-full py-3 text-xl rounded-[2%] focus:outline-none text-black px-3" />
                        <AiOutlineSend size={30} className="text-blue-600 cursor-pointer" />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default StudentMsg