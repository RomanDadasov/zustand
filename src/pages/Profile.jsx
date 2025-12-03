import { useEffect, useState } from 'react'
import { useToken } from '../stores/tokenStores'

const Profile = () => {
    const [user, setUser] = useState()
    const { accessToken } = useToken()

    const getUserInfo = async () => {
        try {
            const res = await fetch("https://ilkinibadov.com/api/v1/auth/me", {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                }
            })
            if (res.ok) {
                const data = await response.json()
                setUser(data)
            }

            } catch (error) {
                console.error(error)

            }
        }

    useEffect(() => {
            getUserInfo()

        }, [])

        return (
            <div className='w-full h-screen flex justify-center item-center'>
                {user.email}


            </div>
        )
    }

    export default Profile