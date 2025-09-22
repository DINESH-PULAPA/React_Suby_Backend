import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
    return (
        <>

            <div className='errorSection'>
                <Link to="/" style={{ textDecoration: 'none', color: 'black',fontSize:'1.5rem' }}>
                    <p>Go to Home</p>
                </Link>
                <h1>404 </h1>
                <div>Page Not Found</div>
            </div>
        </>

    )
}

export default NotFound