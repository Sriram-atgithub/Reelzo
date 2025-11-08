
import React from 'react';
import { Link } from 'react-router-dom';
import { ProviderProfile } from '../types';
import StarRating from './StarRating';
import ServiceBadge from './ServiceBadge';
import { MapPin, BadgeCheck } from 'lucide-react';

interface ProviderCardProps {
    provider: ProviderProfile;
}

const ProviderCard: React.FC<ProviderCardProps> = ({ provider }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
             <div className="relative">
                <img className="h-48 w-full object-cover" src={provider.coverPhoto} alt={`${provider.businessName} cover`} />
                {provider.featured && (
                    <div className="absolute top-2 right-2 bg-secondary text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                        <BadgeCheck className="w-4 h-4" />
                        Featured
                    </div>
                )}
                <div className="absolute -bottom-10 left-4">
                    <img className="h-20 w-20 rounded-full object-cover border-4 border-white shadow-md" src={provider.user.profilePhoto} alt={provider.user.fullName} />
                </div>
            </div>

            <div className="pt-12 p-4">
                <h3 className="text-lg font-bold font-heading text-gray-900 truncate">{provider.businessName}</h3>
                <p className="text-sm text-gray-600">{provider.user.fullName}</p>
                
                <div className="flex items-center mt-2">
                    <StarRating rating={provider.ratings.average} />
                    <span className="text-xs text-gray-500 ml-2">({provider.ratings.count} reviews)</span>
                </div>

                <div className="flex items-center text-sm text-gray-500 mt-2">
                    <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                    {provider.user.location.locality}, {provider.user.location.city}
                </div>

                <div className="flex items-center gap-2 mt-4">
                    {provider.services.slice(0, 4).map(s => (
                        <ServiceBadge key={s.serviceType} service={s.serviceType} size="sm" />
                    ))}
                </div>

                <div className="mt-4 border-t pt-4 flex justify-between items-center">
                    <p className="text-sm text-gray-600">
                        Starts from <span className="font-bold text-gray-800">₹{Math.min(...provider.services.map(s => s.startingPrice)).toLocaleString('en-IN')}</span>
                    </p>
                    <Link
                        to={`/provider/${provider.id}`}
                        className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                    >
                        View Profile
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProviderCard;
