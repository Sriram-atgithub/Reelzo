
import React from 'react';
import { Briefcase, CheckCircle, Clock, FilePlus } from 'lucide-react';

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

const ClientDashboard: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold font-heading mb-6">Client Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <DashboardCard icon={Briefcase} title="Total Projects" value="8" color="bg-blue-500" />
                <DashboardCard icon={Clock} title="Active Projects" value="2" color="bg-indigo-500" />
                <DashboardCard icon={FilePlus} title="Pending Approvals" value="1" color="bg-amber-500" />
                <DashboardCard icon={CheckCircle} title="Completed Projects" value="6" color="bg-green-500" />
            </div>

            {/* Recent Projects Table */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">My Projects</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3">Project ID</th>
                                <th scope="col" className="px-6 py-3">Provider</th>
                                <th scope="col" className="px-6 py-3">Service</th>
                                <th scope="col" className="px-6 py-3">Deadline</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                                <th scope="col" className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="bg-white border-b">
                                <td className="px-6 py-4 font-medium text-gray-900">#PRJ456</td>
                                <td className="px-6 py-4">Pixel Perfect Studios</td>
                                <td className="px-6 py-4">Event Photography</td>
                                <td className="px-6 py-4">2024-08-15</td>
                                <td className="px-6 py-4"><span className="bg-indigo-100 text-indigo-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">In Progress</span></td>
                                <td className="px-6 py-4"><a href="#" className="font-medium text-primary hover:underline">View Details</a></td>
                            </tr>
                            <tr className="bg-white border-b">
                                <td className="px-6 py-4 font-medium text-gray-900">#PRJ455</td>
                                <td className="px-6 py-4">ReelMakers Inc.</td>
                                <td className="px-6 py-4">Reels & Shorts</td>
                                <td className="px-6 py-4">2024-07-30</td>
                                <td className="px-6 py-4"><span className="bg-amber-100 text-amber-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">Pending Review</span></td>
                                <td className="px-6 py-4"><a href="#" className="font-medium text-primary hover:underline">View Details</a></td>
                            </tr>
                            <tr className="bg-white">
                                <td className="px-6 py-4 font-medium text-gray-900">#PRJ450</td>
                                <td className="px-6 py-4">CineVision Productions</td>
                                <td className="px-6 py-4">Full-Form Videos</td>
                                <td className="px-6 py-4">2024-06-20</td>
                                <td className="px-6 py-4"><span className="bg-green-100 text-green-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">Completed</span></td>
                                <td className="px-6 py-4"><a href="#" className="font-medium text-primary hover:underline">View Details</a></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
