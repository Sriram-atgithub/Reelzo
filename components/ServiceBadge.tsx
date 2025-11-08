
import React from 'react';
import { ServiceType } from '../types';
import { Camera, Video, FileText, Smartphone, Tv } from 'lucide-react';

interface ServiceBadgeProps {
    service: ServiceType;
    size?: 'sm' | 'md';
}

const serviceConfig = {
    [ServiceType.EventPhoto]: { icon: Camera, name: "Event Photography" },
    [ServiceType.EventVideo]: { icon: Video, name: "Event Videography" },
    [ServiceType.SocialMedia]: { icon: Smartphone, name: "Social Media" },
    [ServiceType.ReelsShorts]: { icon: Smartphone, name: "Reels & Shorts" },
    [ServiceType.ScriptWriting]: { icon: FileText, name: "Script Writing" },
    [ServiceType.FullVideos]: { icon: Tv, name: "Full-Form Videos" },
};

const ServiceBadge: React.FC<ServiceBadgeProps> = ({ service, size = 'md' }) => {
    const config = serviceConfig[service];
    if (!config) return null;

    const Icon = config.icon;
    const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

    return (
        <div className="group relative flex items-center">
            <div className={`flex items-center justify-center p-2 rounded-full bg-blue-100 text-primary ${size === 'sm' ? 'w-8 h-8' : 'w-10 h-10'}`}>
                <Icon className={iconSize} />
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-max px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                {config.name}
            </div>
        </div>
    );
};

export default ServiceBadge;
