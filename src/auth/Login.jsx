import { useNavigate } from "react-router"
import { useState } from "react"
import { login } from "../services/auth"

function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const navigate = useNavigate();
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await login(formData);
            setFormData({
                email: '',
                password: ''
            });
            navigate('/sidebar');
        } catch (err) {
            console.log(err.response?.data ?? err, 'Login fail')
        }
    }
    return (
        <div className='bg-gray-500 h-auto flex-column items-center justify-content-center'>
            <h1 className='text-4xl text-center'>Login</h1>
            <div className='h-90 w-100 bg-gray-600 m-auto mt-3 border border-1 border-gray-400 rounded-[15px]'>
                <form onSubmit={handleSubmit} method='POST' className='p-6'>
                    <div className='w-full h-auto flex-column items-center justify-content-center'>
                        <label className='w-full text-gray-200'>Email</label>
                        <input onChange={handleChange} value={formData.email} type="email" name="email" placeholder='Username' className='w-full h-8 bg-gray-300 mt-2 rounded-[5px] px-2' />
                        <label className='w-full text-gray-200'>Password</label>
                        <input onChange={handleChange} value={formData.password} type="password" name="password" placeholder='Username' className='w-full h-8 bg-gray-300 mt-2 rounded-[5px] px-2' />
                        <button type="submit" className='w-full h-10 rounded-[10px] bg-blue-700 mt-5 hover:bg-blue-900'>Login</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login
