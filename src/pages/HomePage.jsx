import React from 'react'
import { Link } from 'react-router'
const HomePage = () => {
    return (
        <div className='w-full h-200 p-15'>
            <div className='flex items-center justify-center gap-10 w-full m-auto'>
                <Link to='/register'>
                    <button className='w-[50px] h-[25px] bg-blue-500'>Register</button>
                </Link>
                <Link to='/login'>
                    <button className='w-[50px] h-[25px] bg-blue-500 '>Login</button>
                </Link>
            </div>
        </div>
    )
}

export default HomePage
