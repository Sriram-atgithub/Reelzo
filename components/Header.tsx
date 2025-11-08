
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Camera, Menu, X, LayoutDashboard } from 'lucide-react';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            isActive ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-200'
        }`;
    
    const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
        `block px-3 py-2 rounded-md text-base font-medium ${
            isActive ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-200'
        }`;

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <nav className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <NavLink to="/" className="flex-shrink-0 flex items-center gap-2">
                            <Camera className="h-8 w-8 text-primary" />
                            <span className="font-heading text-2xl font-bold text-gray-800">Reelzo</span>
                        </NavLink>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <NavLink to="/find-providers" className={navLinkClass}>Find Creators</NavLink>
                            <NavLink to="/dashboard/client" className={navLinkClass}>Client Dashboard</NavLink>
                            <NavLink to="/dashboard/provider" className={navLinkClass}>Provider Dashboard</NavLink>
                             <NavLink to="/dashboard/admin" className={navLinkClass}>Admin</NavLink>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="flex items-center space-x-2">
                            <button className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium">Log In</button>
                            <button className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">Sign Up</button>
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            type="button"
                            className="bg-gray-100 inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-800 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-primary"
                            aria-controls="mobile-menu"
                            aria-expanded="false"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? <X className="block h-6 w-6" aria-hidden="true" /> : <Menu className="block h-6 w-6" aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </nav>

            {isMenuOpen && (
                <div className="md:hidden" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <NavLink to="/find-providers" className={mobileNavLinkClass}>Find Creators</NavLink>
                        <NavLink to="/dashboard/client" className={mobileNavLinkClass}>Client Dashboard</NavLink>
                        <NavLink to="/dashboard/provider" className={mobileNavLinkClass}>Provider Dashboard</NavLink>
                        <NavLink to="/dashboard/admin" className={mobileNavLinkClass}>Admin</NavLink>
                    </div>
                    <div className="pt-4 pb-3 border-t border-gray-200">
                        <div className="flex items-center px-5">
                            <div className="flex-shrink-0">
                                <img className="h-10 w-10 rounded-full" src="https://picsum.photos/200" alt="User" />
                            </div>
                            <div className="ml-3">
                                <div className="text-base font-medium leading-none text-gray-800">Guest User</div>
                                <div className="text-sm font-medium leading-none text-gray-500">guest@example.com</div>
                            </div>
                        </div>
                         <div className="mt-3 px-2 space-y-1">
                            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-800 hover:bg-gray-100">Your Profile</a>
                            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-800 hover:bg-gray-100">Settings</a>
                            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-800 hover:bg-gray-100">Sign out</a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
