import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar"; // If using ShadCN Calendar
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { format } from "date-fns";

const Overview = () => {
  const totalProjects = 20;
  const completedProjects = 14;

  const data = [
    { name: "Completed", value: completedProjects },
    { name: "Remaining", value: totalProjects - completedProjects },
  ];

  const COLORS = ["#4ade80", "#60a5fa"];

  const projects = [
    {
      id: 1,
      title: "Mobile Service Request Application - App Development",
      tasks: 12,
      team: 12,
      status: "In Review",
      priority: "High",
      daysLeft: "15 Days left",
      progress: "Progress: 0%",
    },
    {
      id: 2,
      title: "E-commerce Website Redesign",
      tasks: 8,
      team: 6,
      status: "In Progress",
      priority: "Medium",
      daysLeft: "25 Days left",
      progress: "Progress: 35%",
    },
    {
      id: 3,
      title: "Internal HR Portal Upgrade",
      tasks: 20,
      team: 10,
      status: "Planning",
      priority: "Low",
      daysLeft: "40 Days left",
      progress: "Progress: 10%",
    },
  ];


  const [date, setDate] = useState<Date | undefined>(undefined);
  const [showCalendar, setShowCalendar] = useState(false);

  const handleDateSelect = (selected: Date | undefined) => {
    setDate(selected);
    setShowCalendar(false); // hide calendar after selection
  };

  return (
    <div className="w-full h-full">
      {/* Pie Chart Card */}
      <div className="w-72 h-62 mt-10 relative bg-white shadow-md rounded-xl flex flex-col items-center justify-center p-4">
        <p className="text-sm absolute top-4 left-4 font-bold mb-2">Overview</p>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={50}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <div className="mt-4 flex justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-400"></span>
            Completed: {completedProjects}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-400"></span>
            Remaining: {totalProjects - completedProjects}
          </div>
        </div>
      </div>

      {/* Projects Header */}
      <div className="mt-10">
        <h1 className="text-md font-semibold">Upcoming & Ongoing Projects</h1>
        <div className="h-16 flex justify-between items-center mt-4">
          <div>
            <p className="text-sm">Filter:</p>
          </div>

          {/* Drawer Trigger */}
          <Drawer>
            <DrawerTrigger asChild>
              <Button>New Project</Button>
            </DrawerTrigger>
            <DrawerContent className="p-6">
              <div className="max-w-6xl min-w-6xl m-auto">
                <DrawerHeader>
                  <DrawerTitle className="text-xl font-bold">Create New Project</DrawerTitle>
                  <DrawerDescription className="text-gray-500">
                    Fill out the details below to create a new project.
                  </DrawerDescription>
                </DrawerHeader>

                <div className="grid gap-4 py-4">
                  {/* Title */}
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">
                      Title
                    </Label>
                    <Input id="title" placeholder="Enter project title" className="col-span-3" />
                  </div>

                  {/* Date */}
                  <div className="grid grid-cols-4 items-center gap-4 relative">
                    <Label className="text-right">Date</Label>
                    <div className="col-span-3">
                      <Input
                        readOnly
                        value={date ? format(date, "PPP") : ""}
                        onClick={() => setShowCalendar(!showCalendar)}
                        placeholder="Select a date"
                        className="cursor-pointer"
                      />
                      {showCalendar && (
                        <div className="absolute z-50 mt-2 bg-white border rounded-md shadow-lg">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={handleDateSelect}
                            className="rounded-md"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Time */}
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="time" className="text-right">
                      Time
                    </Label>
                    <Input id="time" type="time" className="col-span-3" />
                  </div>

                  {/* Priority */}
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="priority" className="text-right">
                      Priority
                    </Label>
                    <select
                      id="priority"
                      className="col-span-3 border rounded-md px-3 py-2 focus:ring focus:ring-indigo-300"
                    >
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>

                <DrawerFooter>
                  <Button className="w-full">Create</Button>
                  <DrawerClose asChild>
                    <Button variant="outline" className="w-full">
                      Cancel
                    </Button>
                  </DrawerClose>
                </DrawerFooter>
              </div>
            </DrawerContent>
          </Drawer>
        </div>

        {/* Project List */}
        <div className="mt-6 space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="w-full text-sm p-4 h-16 shadow-lg flex justify-between items-center bg-white rounded-lg hover:shadow-xl transition-shadow duration-200"
            >
              <div className="flex-3">
                <h1 className="font-medium text-gray-800">{project.title}</h1>
              </div>
              <div className="flex-1">
                <div className="px-3 py-1 border border-gray-300 rounded-md font-medium text-gray-700 max-w-max min-w-[40px] flex justify-center items-center">
                  {project.tasks}
                </div>
              </div>
              <div className="flex-1">
                <div className="px-3 py-1 border border-gray-300 rounded-md font-medium text-gray-700 flex max-w-max min-w-[40px] justify-center items-center">
                  {project.team}
                </div>
              </div>
              <div className="flex-1">
                <Badge className="bg-[#fdc2c6] text-black font-semibold px-3 py-1">
                  {project.status}
                </Badge>
              </div>
              <div className="flex-1">
                <Badge className="bg-[#e7d0fc] text-black font-semibold px-3 py-1">
                  {project.priority}
                </Badge>
              </div>
              <div className="text-gray-600 text-sm flex-1">{project.daysLeft}</div>
              <div className="text-gray-600 text-sm flex-1">{project.progress}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;
