
import React from 'react';
import { Briefcase, Clock, FilePlus, IndianRupee } from 'lucide-react';

const DashboardCard = ({ icon: Icon, title, value, color }: { icon: React.ElementType, title: string, value: string, color: string }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
        <div className={`p-3 rounded-full ${color}`}>
            <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    </div>
);


const ProviderDashboard: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold font-heading mb-6">Provider Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <DashboardCard icon={Briefcase} title="Total Bookings" value="125" color="bg-blue-500" />
                <DashboardCard icon={Clock} title="Active Projects" value="4" color="bg-indigo-500" />
                <DashboardCard icon={FilePlus} title="Pending Requests" value="3" color="bg-amber-500" />
                <DashboardCard icon={IndianRupee} title="Revenue (Month)" value="₹85,000" color="bg-green-500" />
            </div>
            
            {/* Booking Requests */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">New Booking Requests</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3">Client</th>
                                <th scope="col" className="px-6 py-3">Service</th>
                                <th scope="col" className="px-6 py-3">Event Date</th>
                                <th scope="col" className="px-6 py-3">Budget</th>
                                <th scope="col" className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                             <tr className="bg-white border-b">
                                <td className="px-6 py-4 font-medium text-gray-900">Priya S.</td>
                                <td className="px-6 py-4">Event Photography</td>
                                <td className="px-6 py-4">2024-09-10</td>
                                <td className="px-6 py-4">₹25,000</td>
                                <td className="px-6 py-4 flex gap-2">
                                    <button className="text-sm bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Accept</button>
                                    <button className="text-sm bg-error text-white px-3 py-1 rounded hover:bg-red-600">Decline</button>
                                </td>
                            </tr>
                             <tr className="bg-white border-b">
                                <td className="px-6 py-4 font-medium text-gray-900">Rohan K.</td>
                                <td className="px-6 py-4">Event Video</td>
                                <td className="px-6 py-4">2024-10-05</td>
                                <td className="px-6 py-4">₹40,000</td>
                                 <td className="px-6 py-4 flex gap-2">
                                    <button className="text-sm bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Accept</button>
                                    <button className="text-sm bg-error text-white px-3 py-1 rounded hover:bg-red-600">Decline</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProviderDashboard;
