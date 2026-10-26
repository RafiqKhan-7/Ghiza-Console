
import React from "react";
import { NavLink } from "react-router-dom";
import { FaHouse } from "react-icons/fa6";
import { TiShoppingBag } from "react-icons/ti";
import { HiOutlineInbox } from "react-icons/hi";
import { RiMenuFill } from "react-icons/ri";

function Footer({ className = "" }) {
    const navItems = [
        { name: "Home", path: "/", icon: FaHouse },
        { name: "Orders", path: "/orders", icon: TiShoppingBag },
        { name: "Menu", path: "/menu", icon: HiOutlineInbox },
        { name: "More", path: "/settings", icon: RiMenuFill },
    ];

    return (
        <footer className={`fixed mx-auto bottom-0 z-50 w-full border-t border-gray-200 bg-white shadow-lg md:hidden ${className}`}>
            <nav className="mx-auto flex w-full items-center justify-around">
                {navItems.map(({ name, path, icon: Icon }) => (
                    <NavLink key={name} to={path} end={path === "/"} className={({ isActive }) =>
                        `flex flex-1 flex-col items-center justify-center gap-1 py-3 text-xs font-medium ${isActive ? "text-sky-600" : "text-gray-500"}`}>
                        <Icon size={22} />
                        <span>{name}</span>
                    </NavLink>
                ))}
            </nav>
        </footer>
    );
}

export default Footer;
