
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, Briefcase, IndianRupee, UserCheck } from 'lucide-react';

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

const userGrowthData = [
    { name: 'Jan', users: 20 }, { name: 'Feb', users: 35 }, { name: 'Mar', users: 50 },
    { name: 'Apr', users: 60 }, { name: 'May', users: 80 }, { name: 'Jun', users: 110 },
];

const projectStatusData = [
    { name: 'In Progress', value: 45 },
    { name: 'Completed', value: 120 },
    { name: 'Pending', value: 25 },
    { name: 'Cancelled', value: 10 },
];

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#6b7280'];

const AdminDashboard: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold font-heading mb-6">Admin Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <DashboardCard icon={Users} title="Total Users" value="542" color="bg-blue-500" />
                <DashboardCard icon={UserCheck} title="Providers" value="128" color="bg-purple-500" />
                <DashboardCard icon={Briefcase} title="Active Projects" value="45" color="bg-indigo-500" />
                <DashboardCard icon={IndianRupee} title="Platform Revenue" value="₹2,45,000" color="bg-green-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* User Growth Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">User Growth</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={userGrowthData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="users" fill="#2563eb" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Project Status Distribution */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">Project Status</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={projectStatusData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                                nameKey="name"
                                label={(entry) => `${entry.name} (${entry.value})`}
                            >
                                {projectStatusData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
