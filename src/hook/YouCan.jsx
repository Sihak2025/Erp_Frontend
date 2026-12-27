import { useEffect, useState } from 'react'
import { getUser } from '../services/auth'

const YouCan = () => {
    const [user, setUser] = useState(null)

    useEffect(() => {
        getUser().then(setUser).catch(console.log)
    }, [])

    return (permission) =>
        user?.roles?.includes('admin') || user?.permissions?.includes(permission)
}

export default YouCan