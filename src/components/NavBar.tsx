import type { CSSProperties } from "react";
import { NavLink } from "react-router-dom";

interface NavBarProps {
    userName: string | undefined;
}

export default function NavBar({ userName }: NavBarProps) {

    function renderLoginLogout() {
        const style: CSSProperties = {
            float: 'right'
        };

        if (userName) {
            return (
                <NavLink to="/logout" style={style}>{userName}</NavLink>
            )
        }

        return <NavLink to="/login" style={style}>Login</NavLink>;
    }

    return (
        <div className="navbar">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/profile">Profile</NavLink>
            <NavLink to="/createSpace">Create Spaces</NavLink>
            <NavLink to="/spaces">Spaces</NavLink>
            {renderLoginLogout()}
        </div>
    )
}