
import React from 'react';
import { providers } from '../data/mockData';
import ProviderCard from '../components/ProviderCard';
import FilterPanel from '../components/FilterPanel';
import { Search, ChevronDown } from 'lucide-react';

const FindProvidersPage: React.FC = () => {
    return (
        <div>
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h1 className="text-3xl font-bold font-heading text-gray-900">Find the Perfect Creative Professional</h1>
                <p className="mt-2 text-gray-600">Search for photographers and videographers in Chennai for your next project.</p>
                <div className="mt-4 flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search by name, service, or keyword..." 
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                        />
                    </div>
                    <button className="bg-primary text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors">
                        Search
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                <FilterPanel />

                <main className="w-full">
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-sm text-gray-600">Showing <span className="font-bold">{providers.length}</span> results</p>
                        <div className="relative">
                            <select className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 text-sm focus:outline-none focus:ring-primary focus:border-primary">
                                <option>Sort by: Relevance</option>
                                <option>Rating (High to Low)</option>
                                <option>Price (Low to High)</option>
                                <option>Experience (High to Low)</option>
                            </select>
                             <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {providers.map(provider => (
                            <ProviderCard key={provider.id} provider={provider} />
                        ))}
                    </div>
                     <div className="mt-8 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            <a href="#" className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50">Previous</a>
                            <a href="#" className="px-4 py-2 text-sm font-medium text-white bg-primary border border-primary z-10">1</a>
                            <a href="#" className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 hover:bg-gray-50">2</a>
                            <a href="#" className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 hover:bg-gray-50">3</a>
                            <a href="#" className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50">Next</a>
                        </nav>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default FindProvidersPage;
