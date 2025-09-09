'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AiOutlineHome } from "react-icons/ai";
import { LuShoppingCart } from "react-icons/lu";
import { IoIosMenu } from "react-icons/io";
import { BiCategory } from "react-icons/bi";
import { IoCloseSharp } from "react-icons/io5";
import { IoIosHammer } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import { FaCocktail } from "react-icons/fa";
import { TbBottle } from "react-icons/tb";
import { FaRegCalendarCheck } from "react-icons/fa6";
import { IoChevronDown } from "react-icons/io5";
import { useUIStore } from '@/store/ui/ui-store';
import { FaRobot } from "react-icons/fa6";

export const TopMenu = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { name: 'Home', href: '/', icon: AiOutlineHome },
    { name: 'Crear', href: '/create', icon: IoIosHammer },

  ];

  const categories = [
    { name: 'Con alcohol', href: '/category/men', icon: FaCocktail, color: 'text-pink-500' },
    { name: 'Sin alcohol', href: '/category/women', icon: TbBottle, color: 'text-blue-600' },
    { name: 'De temporada', href: '/category/kid', icon: FaRegCalendarCheck , color: 'text-green-500' },

  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setIsMobileCategoriesOpen(false);
  };

  const toggleMobileCategories = () => {
    setIsMobileCategoriesOpen(!isMobileCategoriesOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openSideMenu = useUIStore(state=> state.openSideMenu);
  const openCart = useUIStore(state=>state.openCart)

  return (
    <>
      {/* Navbar Desktop y Mobile */}
      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-6xl">
        <div className={`${isScrolled ? 'bg-black/50 shadow-xl' : ''} rounded-4xl px-6 py-4`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-indigo-600 rounded-4xl flex items-center justify-center shadow-lg group-hover:shadow-lime-400/25 transition-all duration-300">
                <span className="text-white font-bold text-lg"><FaRobot /></span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-gray-200 bg-clip-text text-transparent">
                Xenith Bar
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-2 px-4 py-2.5 rounded-4xl text-gray-200 hover:text-gray-900 hover:bg-gray-300 transition-all duration-200 group"
                  >
                    <IconComponent className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
              
              {/* Categories Dropdown - Desktop */}
              <div
                className="relative"
                onMouseEnter={() => setIsCategoriesOpen(true)}
                onMouseLeave={() => setIsCategoriesOpen(false)}
              >
                <button className="flex items-center space-x-2 px-4 py-2.5 rounded-4xl text-gray-200 hover:text-gray-900 hover:bg-gray-300 transition-all duration-200 group">
                  <BiCategory className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                  <span className="font-medium">Categories</span>
                  <IoChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isCategoriesOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Dropdown Menu - Desktop */}
                {isCategoriesOpen && (
                  <div className="absolute top-full left-0 -mt-2 pt-4 w-56 z-50">
                    <div className="bg-black/50 backdrop-blur-lg rounded-xl shadow-2xl py-2">
                      {categories.map((category) => {
                        const IconComponent = category.icon;
                        return (
                          <Link
                            key={category.name}
                            href={category.href}
                            className="flex items-center space-x-3 px-4 py-3 text-white hover:text-gray-900 hover:bg-gray-50 transition-all duration-200 group"
                          >
                            <IconComponent className={`w-5 h-5 ${category.color} group-hover:scale-110 transition-transform duration-200`} />
                            <span className="font-medium">{category.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
            {/* CTA Button */}
            <div className="hidden md:flex items-center space-x-3">

                <Link
                    href="/get-started"
                    className="bg-indigo-600 hover:opacity-75 text-black p-3 rounded-4xl font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  <FaSearch/>
                </Link>

                <button onClick={()=>openCart()} className="flex items-center space-x-2 px-5 py-2.5 rounded-4xl text-gray-200 hover:text-gray-900 hover:bg-gray-300 transition-all duration-200 group" >
                  <div className='relative'>
                    <span className='absolute text-xs rounded-full px-2 font-bold -top-2 -right-5 bg-indigo-600 text-black'>
                        3
                    </span>
                    <LuShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform duration-200"/>
                  </div>
                </button>

                <button onClick={()=>openSideMenu()} className='text-gray-200 hover:text-emerald-400'>Menu</button>
            </div>

            {/* Mobile Menu Button */}
            <div className='md:hidden flex flex-row'>

              <Link href='/cart' className="flex items-center space-x-2 px-7 py-2.5 rounded-4xl text-gray-200 hover:text-gray-900 hover:bg-gray-300 transition-all duration-200 group" >
                <div className='relative'>
                    <span className='absolute text-xs rounded-full px-2 font-bold -top-2 -right-5 bg-[#60e011] text-black'>
                        5
                    </span>
                    <LuShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform duration-200"/>

                </div>
                  
              </Link>
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-lg transition-colors duration-200"
              >
                {isMobileMenuOpen ? (
                  <IoCloseSharp className="w-6 h-6 text-gray-200" />
                ) : (
                  <IoIosMenu className="w-6 h-6 text-gray-200" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t bg-black/60 rounded-4xl pr-5 pb-5">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-200"
                    >
                      <IconComponent className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  );
                })}
                
                {/* Mobile Categories Dropdown */}
                <div>
                  <button
                    onClick={toggleMobileCategories}
                    className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-gray-200 transition-all duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <BiCategory className="w-5 h-5" />
                      <span className="font-medium">Categories</span>
                    </div>
                    <IoChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${isMobileCategoriesOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  
                  {/* Mobile Categories List */}
                  {isMobileCategoriesOpen && (
                    <div className="ml-4 mt-2 space-y-1 pl-8 rounded-3xl bg-gray-200">
                      {categories.map((category) => {
                        const IconComponent = category.icon;
                        return (
                          <Link
                            key={category.name}
                            href={category.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm text-gray-600 transition-all duration-200"
                          >
                            <IconComponent className={`w-4 h-4 ${category.color}`} />
                            <span>{category.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
                
                <Link
                  href="/get-started"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex felx-row justify-center items-center mt-3 bg-[#60e011] text-white px-4 py-3  ml-5 rounded-4xl font-semibold text-center shadow-lg transition-all duration-300"
                >
                  <span className='text-black'>Buscar</span>
                  <FaSearch className='ml-2 text-black'/>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Spacer para evitar que el contenido se superponga */}
      <div className="h-24"></div>
    </>
  );
};

