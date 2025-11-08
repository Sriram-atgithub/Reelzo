
import React from 'react';
import { ServiceType } from '../types';
import { SlidersHorizontal } from 'lucide-react';

const serviceTypes = [
    { id: ServiceType.EventPhoto, label: 'Event Photography' },
    { id: ServiceType.EventVideo, label: 'Event Videography' },
    { id: ServiceType.SocialMedia, label: 'Social Media Mgmt' },
    { id: ServiceType.ReelsShorts, label: 'Reels & Shorts' },
    { id: ServiceType.ScriptWriting, label: 'Script Writing' },
    { id: ServiceType.FullVideos, label: 'Full-Form Videos' },
];

const locations = ['All Chennai', 'T. Nagar', 'Adyar', 'Anna Nagar', 'Velachery'];

const experienceLevels = [
    { id: '0-2', label: 'Beginner (0-2 years)' },
    { id: '2-5', label: 'Intermediate (2-5 years)' },
    { id: '5+', label: 'Expert (5+ years)' },
];

const FilterPanel: React.FC = () => {
    return (
        <aside className="w-full lg:w-1/4 xl:w-1/5 bg-white p-6 rounded-lg shadow-md h-fit">
            <h2 className="text-xl font-bold font-heading mb-4 flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5" />
                Filters
            </h2>

            {/* Service Type */}
            <div className="mb-6">
                <h3 className="font-semibold mb-2">Service Type</h3>
                <div className="space-y-2">
                    {serviceTypes.map(service => (
                        <label key={service.id} className="flex items-center text-sm">
                            <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                            <span className="ml-2 text-gray-700">{service.label}</span>
                        </label>
                    ))}
                </div>
            </div>
            
            {/* Location */}
            <div className="mb-6">
                <h3 className="font-semibold mb-2">Location</h3>
                <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    {locations.map(loc => <option key={loc}>{loc}</option>)}
                </select>
            </div>
            
            {/* Experience Level */}
            <div className="mb-6">
                <h3 className="font-semibold mb-2">Experience Level</h3>
                <div className="space-y-2">
                    {experienceLevels.map(exp => (
                        <label key={exp.id} className="flex items-center text-sm">
                            <input type="radio" name="experience" className="h-4 w-4 border-gray-300 text-primary focus:ring-primary" />
                            <span className="ml-2 text-gray-700">{exp.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
                <h3 className="font-semibold mb-2">Price Range</h3>
                <input type="range" min="1000" max="100000" step="1000" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                 <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>₹1k</span>
                    <span>₹100k+</span>
                </div>
            </div>

            <button className="w-full bg-secondary text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors">
                Apply Filters
            </button>
        </aside>
    );
};

export default FilterPanel;
