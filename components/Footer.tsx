
import React from 'react';
import { Camera } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center gap-2 mb-4 md:mb-0">
                         <Camera className="h-8 w-8 text-primary" />
                         <span className="font-heading text-2xl font-bold text-gray-800">Reelzo</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-600">
                        <a href="#" className="hover:text-primary">About Us</a>
                        <a href="#" className="hover:text-primary">Contact</a>
                        <a href="#" className="hover:text-primary">Terms of Service</a>
                        <a href="#" className="hover:text-primary">Privacy Policy</a>
                        <a href="#" className="hover:text-primary">Help Center</a>
                    </div>
                    <div className="text-sm text-gray-500 mt-4 md:mt-0">
                        &copy; {new Date().getFullYear()} Reelzo. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
