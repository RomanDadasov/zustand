import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';

const Details = () => {
    const [product, setProduct] = useState({})
    const location = useLocation()
    // const isProduct = location.state  - linkde gorsenmir
    const { id } = useParams()

    const getProductDetails = async () => {
        try {
            const res = await fetch(`https://ilkinibadov.com/api/v1/products/${id}/details`)
            if (res.ok) {
                const data = await res.json()
                console.log(data)
                setProduct(data)
            }
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        console.log(isProduct)
        getProductDetails()
    }, [id])

    return (
        <div className='w-full h-screen flex justify-center items-center'>
            <h2>{product.title}</h2>   
        </div>
    )
}

export default Details