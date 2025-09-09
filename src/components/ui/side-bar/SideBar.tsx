"use client";

import { useUIStore } from "@/store/ui/ui-store";
import clsx from "clsx";
import Link from "next/link";
import { FaSearch } from "react-icons/fa";
import { IoCloseOutline, IoLogInOutline, IoLogOutOutline, IoPeopleOutline, IoPersonOutline, IoShirtOutline, IoTicketOutline } from "react-icons/io5"

export const SideBar = () => {

    const isSideMenuOpen = useUIStore(state=> state.isSideMenuOpen);
    const closeMenu = useUIStore(state=> state.closeSideMenu);

  return (
    <div>
        {/* Overlay */}
        {isSideMenuOpen &&(
                <div className="fixed top-0 left-0 w-screen h-screen z-[60] bg-black/30"></div>
            )
        }
        
        {/* Backdrop */}
        {isSideMenuOpen&&(
            <div onClick={closeMenu} className="fixed top-0 left-0 w-screen h-screen z-[60] backdrop-filter backdrop-blur-sm"></div>

        )}

        {/* Sidebar */}
        <nav className={
            clsx(
                "fixed p-6 right-0 top-0 w-[400px] h-screen bg-white/95 backdrop-blur-lg z-[70] shadow-2xl border-l border-gray-100/50 transform transition-all duration-300",
                {
                    "translate-x-full": !isSideMenuOpen
                }
            )
        }>
            
            {/* Header */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                    Menu
                </h2>
                <IoCloseOutline
                    size={32}
                    className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
                    onClick={()=>{closeMenu()}}
                />
            </div>

            {/* Content aquí */}
            <div className="relative mt-5 mb-5">
                <FaSearch size={20} className="absolute top-2 left-2"/>
                <input
                    type="text"
                    placeholder="Buscar"
                    className="w-full bg-black/20 rounded-4xl pl-10 py-1 pr-10 text-xl border-2 focus:outline-none focus:border-emerald-400"
                />
            </div>

            <Link
                href="/"
                className="flex items-center mt-3 p-4 hover:bg-gray-300 rounded-4xl transition-all "
            >
                <IoPersonOutline size={20}/>
                <span className="ml-3 text-xl">Perfil</span>
            </Link>
            <Link
                href="/"
                className="flex items-center mt-3 p-4 hover:bg-gray-300 rounded-4xl transition-all "
            >
                <IoTicketOutline size={20}/>
                <span className="ml-3 text-xl">Ordenes</span>
            </Link>
            <Link
                href="/"
                className="flex items-center mt-3 p-4 hover:bg-gray-300 rounded-4xl transition-all "
            >
                <IoLogInOutline size={20}/>
                <span className="ml-3 text-xl">Ingresar</span>
            </Link>
            <Link
                href="/"
                className="flex items-center mt-3 p-4 hover:bg-gray-300 rounded-4xl transition-all "
            >
                <IoLogOutOutline size={20}/>
                <span className="ml-3 text-xl">Salir</span>
            </Link>

            <div className="w-full h-px bg-gray-400 my-5"/>

            <Link
                href="/"
                className="flex items-center mt-3 p-4 hover:bg-gray-300 rounded-4xl transition-all "
            >
                <IoShirtOutline size={20}/>
                <span className="ml-3 text-xl">Productos</span>
            </Link>
            <Link
                href="/"
                className="flex items-center mt-3 p-4 hover:bg-gray-300 rounded-4xl transition-all "
            >
                <IoTicketOutline size={20}/>
                <span className="ml-3 text-xl">Ordenes</span>
            </Link>
            <Link
                href="/"
                className="flex items-center mt-3 p-4 hover:bg-gray-300 rounded-4xl transition-all "
            >
                <IoPeopleOutline size={20}/>
                <span className="ml-3 text-xl">Usuarios</span>
            </Link>
            
        </nav>
    </div>
  )
}
