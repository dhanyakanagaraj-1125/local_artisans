
import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {

    return (
        <div className="flex space-x-4">
    <Link to="/" className="hover:underline">Dashboard</Link>
    <Link to="/tasks" className="hover:underline">Tasks</Link>
    <Link to="/register" className="hover:underline">Register</Link>
    <Link to="/login" className="hover:underline">Login</Link>
</div>
    )
}

export default Navbar
