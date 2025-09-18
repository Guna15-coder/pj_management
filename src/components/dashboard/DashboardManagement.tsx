import { useState } from "react";
import {
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";
import { Button } from "../ui/button";
import { useOutletContext } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { FaCaretSquareUp, FaHeartbeat, FaTasks, FaUsers } from "react-icons/fa";
import { FaDiagramProject } from "react-icons/fa6";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { FilesIcon } from "lucide-react";
import { IoIosAttach } from "react-icons/io";

const projects = [
    {
        name: "Website Redesign",
        progress: 75,
        deadline: "Sep 30",
        team: [
            { src: "https://png.pngtree.com/png-vector/20191101/ourmid/pngtree-cartoon-color-simple-male-avatar-png-image_1934459.jpg", fallback: "A" },
            { src: "https://png.pngtree.com/png-vector/20220817/ourmid/pngtree-man-avatar-with-circle-frame-vector-ilustration-png-image_6110328.png", fallback: "B" },
            { src: "https://static.vecteezy.com/system/resources/previews/048/216/761/non_2x/modern-male-avatar-with-black-hair-and-hoodie-illustration-free-png.png", fallback: "C" },
        ],
    },
    {
        name: "Mobile App Launch",
        progress: 40,
        deadline: "Oct 15",
        team: [
            { src: "https://png.pngtree.com/png-vector/20191101/ourmid/pngtree-cartoon-color-simple-male-avatar-png-image_1934459.jpg", fallback: "A" },
            { src: "https://png.pngtree.com/png-vector/20220817/ourmid/pngtree-man-avatar-with-circle-frame-vector-ilustration-png-image_6110328.png", fallback: "B" },
            { src: "https://static.vecteezy.com/system/resources/previews/048/216/761/non_2x/modern-male-avatar-with-black-hair-and-hoodie-illustration-free-png.png", fallback: "C" },
        ],
    },
    {
        name: "API Integration",
        progress: 55,
        deadline: "Oct 05",
        team: [
            { src: "https://png.pngtree.com/png-vector/20191101/ourmid/pngtree-cartoon-color-simple-male-avatar-png-image_1934459.jpg", fallback: "A" },
            { src: "https://png.pngtree.com/png-vector/20220817/ourmid/pngtree-man-avatar-with-circle-frame-vector-ilustration-png-image_6110328.png", fallback: "B" },
            { src: "https://static.vecteezy.com/system/resources/previews/048/216/761/non_2x/modern-male-avatar-with-black-hair-and-hoodie-illustration-free-png.png", fallback: "C" },
            { src: "https://static.vecteezy.com/system/resources/previews/048/216/761/non_2x/modern-male-avatar-with-black-hair-and-hoodie-illustration-free-png.png", fallback: "C" },
        ],
    },
];


const DashboardManagement = () => {
    const { role } = useOutletContext<{ role: string }>();

    const [teamMembers] = useState([
        { name: "Alice Johnson", role: "Frontend Developer", status: "Online" },
        { name: "Mark Lee", role: "Backend Developer", status: "Away" },
        { name: "Sara Khan", role: "QA Engineer", status: "Online" },
    ]);

    const lineData = [
        { name: "Jan", projects: 12 },
        { name: "Feb", projects: 19 },
        { name: "Mar", projects: 15 },
        { name: "Apr", projects: 22 },
        { name: "May", projects: 18 },
        { name: "Jun", projects: 25 },
    ];

    const pieData = [
        { name: "Completed", value: 65 },
        { name: "Pending", value: 35 },
    ];

    const pieColors = ["#34d399", "#60a5fa"];

    const stats = [
        { title: "Total Users", value: "1,245", sub: "Active: 980 | Inactive: 265", background: "lightOrange", icon: <FaUsers /> },
        { title: "Total Projects", value: "87", sub: "This Month: 12", background: "lightGreen", icon: <FaDiagramProject /> },
        { title: "Total Tasks", value: "540", sub: "Completed: 420 | Pending: 120", background: "lightPink", icon: <FaTasks /> },
        { title: "System Uptime", value: "99.98%", sub: "Stable", background: "lightYellow", icon: <FaCaretSquareUp /> },
    ];

    const meetings = [
        { title: "Dev Sync Meeting", date: "Mon, Sep 22", time: "10:00 AM", link: "#" },
        { title: "Retrospective Meeting", date: "Tue, Sep 23", time: "09:00 AM", link: "#" },
        { title: "QA Alignment Call", date: "Thu, Sep 25", time: "11:00 AM", link: "#" },
    ];

    const [tasks, setTasks] = useState([
        {
            task: "Implement login UI",
            status: "In Progress",
            assignedBy: "Alice Johnson",
            dueDate: "2025-09-22",
            progress: 50,
        },
        {
            task: "Fix API error handling",
            status: "Pending",
            assignedBy: "Mark Lee",
            dueDate: "2025-09-25",
            progress: 10,
        },
        {
            task: "Write unit tests for dashboard",
            status: "Completed",
            assignedBy: "Sara Khan",
            dueDate: "2025-09-20",
            progress: 100,
        },
    ]);

    const handleStatusChange = (index: number, newStatus: string) => {
        const updated = [...tasks];
        updated[index].status = newStatus;
        updated[index].progress = newStatus === "Completed" ? 100 : updated[index].progress;
        setTasks(updated);
    };

    return (
        <div className="min-h-screen flex bg-transparent">
            {/* Main Content */}
            <div className="flex-1 p-6">
                {role === "admin" && (
                    <>
                        {/* Header */}
                        <h1 className="text-3xl font-bold text-gray-800 mb-1">Dashboard Overview</h1>
                        <p className="text-xs mb-8 text-gray-500">
                            Welcome back, Guna. Here’s your latest snapshot.
                        </p>

                        {/* Stats Section */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-4">
                            {stats.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-col rounded-xl bg-white p-6 shadow-md transition-transform duration-300 ease-in-out hover:-translate-y-1"
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                                            <h2 className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</h2>
                                        </div>
                                        <div className="flex-shrink-0 w-10 h-10 flex justify-center items-center rounded-full bg-gray-100">
                                            {stat.icon}
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-400">{stat.sub}</p>
                                </div>
                            ))}
                        </div>

                        {/* Graph + Pie Chart */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
                            {/* Line Chart */}
                            <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-6 border border-gray-200">
                                <h2 className="text-xl font-bold text-gray-800 mb-2">Project Trends</h2>
                                <p className="text-sm text-gray-500 mb-6">Monthly project activity over time</p>
                                <div className="h-72">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={lineData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                            <defs>
                                                <linearGradient id="colorProjects" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                                                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                                            <XAxis dataKey="name" tickLine={false} axisLine={false} className="text-xs text-gray-500" />
                                            <YAxis tickLine={false} axisLine={false} className="text-xs text-gray-500" />
                                            <Tooltip contentStyle={{ borderRadius: '12px', borderColor: '#e5e7eb', backgroundColor: 'white' }} labelStyle={{ fontWeight: 'bold' }} />
                                            <Line
                                                type="monotone"
                                                dataKey="projects"
                                                stroke="#10B981"
                                                strokeWidth={3}
                                                dot={{ r: 4, fill: '#10B981' }}
                                                activeDot={{ r: 6, stroke: '#10B981', strokeWidth: 2 }}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Pie Chart */}
                            <div className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center border border-gray-200">
                                <h2 className="text-xl font-bold text-gray-800 mb-2">Task Completion</h2>
                                <p className="text-sm text-gray-500 mb-4">Current project status</p>
                                <div className="w-full flex-1">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                dataKey="value"
                                                nameKey="name"
                                                cx="50%"
                                                cy="50%"
                                                outerRadius={80}
                                                innerRadius={50}
                                                paddingAngle={5}
                                                cornerRadius={10}
                                                startAngle={90}
                                                endAngle={-270}
                                            >
                                                {pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend
                                                wrapperStyle={{ fontSize: '14px' }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>

                        {/* System Health */}
                        <div className="w-full bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl">
                            <div className="bg-emerald-100 p-6 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <FaHeartbeat className="text-emerald-600 text-2xl animate-pulse" />
                                    <h2 className="text-xl font-semibold text-emerald-800">System Health</h2>
                                </div>
                            </div>
                            <div className="p-6">
                                <p className="text-sm text-gray-600 mb-4">
                                    Your system is running optimally with no critical issues detected.
                                </p>
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                                    <span className="text-emerald-700 font-medium text-sm">All Systems Operational</span>
                                </div>
                                <div className="flex justify-between items-center mt-auto">
                                    <p className="text-xs text-gray-400">Last Checked: Just now</p>
                                    <button
                                        className="px-4 py-2 text-gray-500 border border-gray-200 hover:bg-gray-100 hover:text-gray-700 transition-colors rounded-md"
                                    >
                                        Check Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>

                )}

                {role === "project_manager" && (
                    <div className="space-y-10">
                        {/* Header */}
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800 mb-1">Project Manager Dashboard</h1>
                            <p className="text-xs text-gray-500 mb-8">
                                Overview of your projects, teams, and management tools.
                            </p>
                        </div>

                        {/* Active Projects */}
                        <div className="flex flex-wrap gap-6 w-full">
                            {projects.map((project, idx) => (
                                <Card
                                    key={idx}
                                    className="w-[300px] rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow"
                                >
                                    <CardHeader className="pb-2">
                                        <div className="flex justify-between items-center">
                                            <CardTitle className="text-md font-bold text-gray-800">
                                                {project.name}
                                            </CardTitle>
                                            <Badge className="text-xs font-medium bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full shadow-sm">
                                                {project.deadline}
                                            </Badge>
                                        </div>
                                        {/* Team Avatars */}
                                        <div className="flex justify-between mt-1">
                                            <div className="flex ">
                                                {project.team.map((member, i) => (
                                                    <Avatar>
                                                        <AvatarImage src={member.src} className="h-8 w-8 object-contain border-white bg-white shadow-sm -ml-2 first:ml-0" />
                                                        <AvatarFallback>CN</AvatarFallback>
                                                    </Avatar>
                                                ))}
                                            </div>
                                            <div className="flex gap-2 justify-center items-center">
                                                <div className="text-xs flex gap-1 items-center justify-center border border-gray-300 p-1 rounded-sm text-gray-600">
                                                    <IoIosAttach />
                                                    <span>12</span>
                                                </div>
                                                <div className="text-xs flex gap-1 items-center justify-center border border-gray-300 p-1 rounded-sm text-gray-600">
                                                    <FilesIcon />
                                                    <span>5</span>
                                                </div>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="w-full">
                                            <Progress value={project.progress} className="[&>div]:bg-gray-800 h-[5px] bg-gray-200" />
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Team Members */}
                        <Card className="bg-white" >
                            {/* Header */}
                            <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div>
                                    <CardTitle className="text-xl font-semibold text-gray-800">Recent Projects</CardTitle>
                                    <CardDescription className="text-sm text-gray-500">
                                        Track your ongoing tasks and deadlines
                                    </CardDescription>
                                </div>

                                {/* Top Actions */}
                                <div className="flex gap-3">
                                    <Button variant="outline" size="sm" className="hover:bg-white text-gray-700">
                                        Filter
                                    </Button>
                                    <Button className="bg-blue-500 hover:bg-blue-600 text-white" size="sm">
                                        + New Project
                                    </Button>
                                </div>
                            </CardHeader>

                            {/* Content */}
                            <CardContent>
                                <div className="divide-y divide-gray-200">
                                    {projects.map((p, idx) => (
                                        <div
                                            key={idx}
                                            className="flex flex-col md:flex-row md:items-center py-4 px-2 hover:bg-white/70 rounded-xl transition"
                                        >
                                            <div className="flex flex-col flex-1">
                                                <p className="font-medium text-gray-800">{p.name}</p>
                                                <p className="text-sm text-gray-500">Deadline: {p.deadline}</p>
                                            </div>

                                            <div className="flex items-center gap-4 mt-3 md:mt-0">
                                                <Badge className="bg-blue-100 text-blue-600">{p.progress}%</Badge>
                                                <Button variant="ghost" size="sm" className="hover:bg-gray-100 text-gray-700">
                                                    View
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="hover:bg-red-100 text-red-500"
                                                >
                                                    Remove
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between mt-6">
                                    <p className="text-sm text-gray-500">Showing {projects.length} of {projects.length}</p>
                                    <Button variant="outline" size="sm" className="hover:bg-gray-100 text-gray-700">
                                        View All
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {role === "developer" && (
                    <div className="space-y-10">
                        {/* Header */}
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800 mb-1">Dashboard</h1>
                            <p className="text-xs text-gray-500 mb-8">
                                Overview of your assigned tasks, project progress, and tools.
                            </p>
                        </div>

                        {/* Assigned Projects */}
                        <div className="flex flex-wrap gap-6">
                            {[
                                { name: "Website Redesign", progress: 65, deadline: "Sep 28" },
                                { name: "Mobile App Launch", progress: 35, deadline: "Oct 12" },
                                { name: "API Integration", progress: 50, deadline: "Oct 05" },
                            ].map((project, idx) => (
                                <Card
                                    key={idx}
                                    className="w-[350px] bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                                >
                                    <CardHeader>
                                        <CardTitle className="text-lg font-semibold text-gray-800">
                                            {project.name}
                                        </CardTitle>
                                        <CardDescription className="text-sm text-gray-500">
                                            Deadline: {project.deadline}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <Progress
                                            value={project.progress}
                                            className="h-2 bg-gray-200 [&>div]:bg-gray-800"
                                        />
                                        <p className="text-sm text-gray-600 mt-2">
                                            {project.progress}% Complete
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* My Tasks and Code Reviews */}
                        <div className="flex flex-col lg:flex-row gap-6">
                            {/* My Tasks */}
                            <Card className="flex flex-1 flex-col bg-white rounded-xl border border-gray-200 shadow-sm">
                                <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div>
                                        <CardTitle className="text-xl font-semibold text-gray-800">
                                            My Tasks
                                        </CardTitle>
                                        <CardDescription className="text-sm text-gray-500">
                                            Assigned tasks for the current sprint
                                        </CardDescription>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-gray-800 border-gray-300 hover:bg-gray-50"
                                    >
                                        View All Tasks
                                    </Button>
                                </CardHeader>

                                <CardContent className="divide-y divide-gray-200">
                                    {tasks.map((t, idx) => (
                                        <div key={idx} className="py-4">
                                            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                                <div className="flex-1 mb-3 md:mb-0">
                                                    <p className="font-medium text-gray-800">{t.task}</p>
                                                    <p className="text-xs text-gray-500">
                                                        Assigned by{" "}
                                                        <span className="font-medium text-gray-800">{t.assignedBy}</span> • Due:{" "}
                                                        <span className="font-medium text-gray-800">{t.dueDate}</span>
                                                    </p>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <span className="text-sm text-gray-800">{t.status}</span>
                                                    <Select onValueChange={(val) => handleStatusChange(idx, val)}>
                                                        <SelectTrigger className="w-[130px] text-gray-800 border-gray-300">
                                                            <SelectValue placeholder="" />
                                                        </SelectTrigger>
                                                        <SelectContent className="bg-white">
                                                            <SelectItem value="Pending">Pending</SelectItem>
                                                            <SelectItem value="In Progress">In Progress</SelectItem>
                                                            <SelectItem value="Completed">Completed</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                            </div>

                                            <div className="mt-3">
                                                <Progress
                                                    value={t.progress}
                                                    className="h-2 bg-gray-200 [&>div]:bg-gray-800"
                                                />
                                                <p className="text-xs text-gray-500 mt-1">{t.progress}% Complete</p>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>

                            {/* Code Reviews */}
                            <Card className="flex flex-1 flex-col bg-white rounded-xl border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="text-xl font-semibold text-gray-800">
                                        Code Reviews
                                    </CardTitle>
                                    <CardDescription className="text-sm text-gray-500">
                                        Pull requests pending your review
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="divide-y divide-gray-200">
                                    {[
                                        { title: "Feature: Auth API", author: "Mark Lee", status: "Waiting" },
                                        { title: "Fix: Dashboard bug", author: "Alice Johnson", status: "In Review" },
                                    ].map((pr, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center justify-between py-3 hover:bg-gray-50 transition"
                                        >
                                            <div>
                                                <p className="font-medium text-gray-800">{pr.title}</p>
                                                <p className="text-xs text-gray-500">By {pr.author}</p>
                                            </div>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="text-gray-800 border-gray-300 hover:bg-gray-50"
                                            >
                                                Review
                                            </Button>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}




            </div>

            {/* Right Side */}
            <div className="w-[300px] max-h-max p-6 rounded-2xl bg-gray-100">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Events & Meetings</h2>
                <div className="space-y-4">
                    {meetings.map((meeting, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-lg shadow p-4 flex items-start hover:shadow-md transition"
                        >
                            <img
                                src="https://cdn.iconscout.com/icon/free/png-256/free-google-meet-logo-icon-svg-download-png-2476480.png?f=webp"
                                alt="Google Meet"
                                className="w-8 h-8 mr-3"
                            />
                            <div>
                                <p className="font-light text-sm text-gray-800">{meeting.title}</p>
                                <p className="text-xs text-gray-500">
                                    {meeting.date} — {meeting.time}
                                </p>
                                <a href={meeting.link} className="text-blue-500 text-sm hover:underline">
                                    Join Meeting
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DashboardManagement;
