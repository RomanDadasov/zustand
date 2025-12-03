import { useState } from 'react'
import { useToken } from '../stores/tokenStores'

const Login = () => {
    const {setAccessToken, setRefreshToken} = useToken()
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const handleChange = (title, value) => {
        setFormData(prevState => ({
            ...prevState,
            [title]: value
        }))
    }

    const handleLogin = async () => {
        try {
            const res = await fetch("https://ilkinibadov.com/api/v1/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })

            if (res.ok) {
                const data = await res.json()
                setAccessToken(data.accessToken)
                setRefreshToken(data.refreshToken)
                console.log(data)

            }


        } catch (error) {
            console.error(error)

        }
    }



    return (
        <div className='w-full h-screen flex justify-center items-center'>
            <div className="max-w-[300px] w-full flex flex-col gap-5 p-5">


                <input
                    value={formData.email}
                    placeholder="Enter your email"
                    type="email"
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="border border-zinc-300 p-2"
                />


                <input
                    value={formData.password}
                    placeholder="Enter your password"
                    type="password"
                    onChange={(e) => handleChange("password", e.target.value)}
                    className="border border-zinc-300 p-2"
                />

                <button onClick={handleLogin} className="bg-slate-900 text-white py-2">Login</button>
            </div>
        </div>
    )
}

export default Login
