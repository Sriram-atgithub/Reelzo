
import React from 'react';
import { useParams } from 'react-router-dom';
import { getProviderById } from '../data/mockData';
import StarRating from '../components/StarRating';
import { MapPin, Briefcase, Settings, Star, MessageSquare, CheckCircle } from 'lucide-react';
import ServiceBadge from '../components/ServiceBadge';

const ProviderProfilePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const provider = getProviderById(id || '');

    if (!provider) {
        return <div className="text-center py-20">Provider not found.</div>;
    }

    return (
        <div className="max-w-6xl mx-auto">
            {/* Header Section */}
            <div className="relative bg-white rounded-lg shadow-lg overflow-hidden">
                <img src={provider.coverPhoto} alt={`${provider.businessName} cover`} className="w-full h-48 md:h-64 object-cover"/>
                <div className="absolute top-0 left-0 w-full h-full bg-black/30"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full flex flex-col md:flex-row items-center md:items-end gap-4">
                    <img src={provider.user.profilePhoto} alt={provider.user.fullName} className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg"/>
                    <div>
                        <h1 className="text-3xl font-bold font-heading text-white drop-shadow-md">{provider.businessName}</h1>
                        <p className="text-lg text-gray-200 drop-shadow-md">{provider.tagline}</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                {/* Left Column (Info) */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="flex items-center gap-4 mb-4">
                            <div>
                                <h2 className="text-xl font-bold">{provider.user.fullName}</h2>
                                <div className="flex items-center text-sm text-gray-500 mt-1">
                                    <MapPin className="w-4 h-4 mr-1"/>
                                    {provider.user.location.locality}, {provider.user.location.city}
                                </div>
                            </div>
                        </div>
                         <div className="flex items-center justify-between text-sm py-2 border-b">
                            <div className="flex items-center gap-2 text-gray-600"><Star className="w-4 h-4 text-amber-400"/>Rating</div>
                            <div className="flex items-center font-semibold">
                                <StarRating rating={provider.ratings.average}/>
                                <span className="ml-1">({provider.ratings.count})</span>
                            </div>
                         </div>
                         <div className="flex items-center justify-between text-sm py-2 border-b">
                            <div className="flex items-center gap-2 text-gray-600"><Briefcase className="w-4 h-4 text-indigo-500"/>Experience</div>
                            <span className="font-semibold">{provider.yearsOfExperience} years</span>
                         </div>
                         <button className="w-full mt-6 bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                           <MessageSquare className="w-5 h-5"/> Send Booking Request
                        </button>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg shadow-md">
                         <h3 className="font-bold text-lg mb-4">Services Offered</h3>
                         <ul className="space-y-3">
                            {provider.services.map(service => (
                                <li key={service.serviceType} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4 text-success"/>
                                        <span className="text-gray-700">{service.serviceType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                                    </div>
                                    <span className="font-semibold text-gray-800">from ₹{service.startingPrice.toLocaleString('en-IN')}</span>
                                </li>
                            ))}
                         </ul>
                    </div>
                </div>

                {/* Right Column (Tabs) */}
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                     <h3 className="font-bold text-xl mb-4">About {provider.businessName}</h3>
                     <p className="text-gray-600 leading-relaxed whitespace-pre-line">{provider.bio}</p>

                     <h3 className="font-bold text-xl mt-8 mb-4">Portfolio</h3>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {provider.portfolio.map((item, index) => (
                            <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
                                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"/>
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <p className="text-white text-center p-2">{item.title}</p>
                                </div>
                            </div>
                        ))}
                     </div>

                     <h3 className="font-bold text-xl mt-8 mb-4">Client Reviews ({provider.reviews.length})</h3>
                     <div className="space-y-6">
                        {provider.reviews.map(review => (
                            <div key={review.id} className="flex gap-4">
                                <img src={review.reviewerPhoto} alt={review.reviewerName} className="w-12 h-12 rounded-full"/>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold">{review.reviewerName}</p>
                                        <StarRating rating={review.rating} />
                                    </div>
                                    <p className="text-xs text-gray-500 mb-1">{review.createdAt.toLocaleDateString()}</p>
                                    <p className="text-sm text-gray-600">{review.review}</p>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>
            </div>
        </div>
    );
};

export default ProviderProfilePage;
