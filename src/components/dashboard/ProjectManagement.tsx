import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, LayoutGrid, List } from "lucide-react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { IoIosAttach } from "react-icons/io";
import { FaFile } from "react-icons/fa";

interface Project {
  id: number;
  name: string;
  status: "In Progress" | "Completed" | "On Hold";
  dueDate: string;
  owner: string;
}
const ProjectManagement = () => {
  const { role } = useOutletContext<{ role: string }>();

  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress":
        return "bg-blue-100 text-blue-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      case "On Hold":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Interview Preparation Tracker",
      department: "Engineering",
      manager: "John Doe",
      location: "Remote",
      tasks: [
        {
          id: 101,
          title: "Setup Supabase tables",
          description: "Design and configure the Supabase database schema for goals and sub_topics.",
          category: "Backend",
          status: "In Progress",
          deadline: "2025-09-20",
          attachments: 2, // e.g., ER diagram, notes
          files: 1,       // actual uploaded file count
        },
        {
          id: 102,
          title: "Integrate authentication",
          description: "Implement Supabase authentication with email and OAuth providers.",
          category: "Backend",
          status: "Completed",
          deadline: "2025-09-10",
          attachments: 1, // e.g., flow diagram
          files: 3,       // uploaded code snippets or docs
        },
        {
          id: 103,
          title: "Create dashboard UI",
          description: "Build the React dashboard with cards for tasks, projects, and code reviews.",
          category: "Frontend",
          status: "Pending",
          deadline: "2025-09-25",
          attachments: 0,
          files: 0,
        },
      ],
    },
    {
      id: 2,
      name: "Goal Tracker UI",
      department: "Frontend",
      manager: "Jane Smith",
      location: "Chennai Office",
      tasks: [
        {
          id: 201,
          title: "Build progress tracker",
          description: "Implement a visual progress tracker for dynamic goals.",
          category: "Frontend",
          status: "In Progress",
          deadline: "2025-09-22",
          attachments: 1,
          files: 2,
        },
        {
          id: 202,
          title: "Connect Supabase API",
          description: "Integrate Supabase API to fetch and update goal data dynamically.",
          category: "Integration",
          status: "Pending",
          deadline: "2025-09-27",
          attachments: 0,
          files: 1,
        },
      ],
    },
  ]);


  const [project] = useState<Project[]>([
    { id: 1, name: "Website Redesign", status: "In Progress", dueDate: "2025-10-15", owner: "Alice" },
    { id: 2, name: "Mobile App Launch", status: "On Hold", dueDate: "2025-11-20", owner: "Bob" },
    { id: 3, name: "Marketing Campaign", status: "Completed", dueDate: "2025-09-10", owner: "Clara" },
  ]);

  const statuses = ["Pending", "In Progress", "Completed"];

  const onDragEnd = (result: any, projectId: number) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;

    // Only handle if moved to different status or position
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;


    setProjects((prev) =>
      prev.map((project) => {
        if (project.id !== projectId) return project;
        const tasks = Array.from(project.tasks);

        // Find dragged task
        const taskIndex = tasks.findIndex((t) => t.id.toString() === draggableId);
        const [movedTask] = tasks.splice(taskIndex, 1);
        movedTask.status = destination.droppableId;
        tasks.splice(destination.index, 0, movedTask);

        return { ...project, tasks };
      })
    );
  };

  const KanbanBoard = ({ tasks, projectId }: { tasks: any[]; projectId: number }) => (
    <DragDropContext onDragEnd={(result) => onDragEnd(result, projectId)}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
        {statuses.map((status, idx) => (
          <Droppable droppableId={status} key={status}>
            {(provided) => (
              <Card
                ref={provided.innerRef}
                {...provided.droppableProps}
                // Add right border except for the last column
                className={`rounded-2xl border-none shadow-none bg-transparent 
              ${idx !== statuses.length - 1 ? "sm:border-r sm:border-gray-200" : ""}`}
              >
                {/* Column Header */}
                <CardHeader>
                  <CardTitle
                    className={`text-md font-bold ${status === "Pending"
                        ? "text-pink-500"
                        : status === "In Progress"
                          ? "text-yellow-500"
                          : status === "Completed"
                            ? "text-green-600"
                            : "text-gray-800"
                      }`}
                  >
                    {status}
                  </CardTitle>
                </CardHeader>

                {/* Tasks */}
                <CardContent className="space-y-2 min-h-[120px]">
                  {tasks
                    .filter((t) => t.status === status)
                    .map((task, index) => (
                      <Draggable
                        draggableId={task.id.toString()}
                        index={index}
                        key={task.id}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`p-3 bg-white rounded-xl border transition 
                          ${snapshot.isDragging
                                ? "shadow-lg bg-purple-50"
                                : "hover:shadow"
                              }`}
                          >
                            {/* Category */}
                            <p className="text-xs px-2 bg-darkOrange max-w-max text-white rounded-full py-[0.5px]">
                              UX Design
                            </p>

                            {/* Title & Description */}
                            <p className="font-bold mt-2">{task.title}</p>
                            <p className="font-medium">{task.description}</p>

                            {/* Footer */}
                            <div className="flex justify-between">
                              <p className="text-xs bg-red-800 max-w-max mt-2 px-2 py-[0.5px] text-white rounded-full">
                                {task.deadline}
                              </p>
                              <div className="flex text-xs gap-2">
                                <p className="flex gap-1 items-center border rounded-lg px-1">
                                  <IoIosAttach />
                                  <span>12</span>
                                </p>
                                <p className="flex gap-1 items-center border rounded-lg px-1">
                                  <FaFile />
                                  <span>5</span>
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                  {tasks.filter((t) => t.status === status).length === 0 && (
                    <p className="text-xs text-gray-400">No tasks</p>
                  )}
                </CardContent>
              </Card>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>

  );

  const TaskList = ({ tasks }: { tasks: any[] }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Task</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Deadline</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((task) => (
          <TableRow key={task.id}>
            <TableCell>{task.title}</TableCell>
            <TableCell>
              <Badge
                variant={
                  task.status === "Completed"
                    ? "default"
                    : task.status === "In Progress"
                      ? "secondary"
                      : "outline"
                }
              >
                {task.status}
              </Badge>
            </TableCell>
            <TableCell>{task.deadline}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <div className="p-6 space-y-6">
      {role === "project_manager" && (
        <div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">Project Management</h1>
              <p className="text-xs mt-1 text-gray-500">Manage and track all projects</p>
            </div>
            <Button size="sm">
              <PlusCircle className="h-4 w-4 mr-2" />
              Add Task
            </Button>
          </div>

          <div className="flex items-center gap-2 mt-4">
            <Button
              variant={viewMode === "kanban" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("kanban")}
            >
              <LayoutGrid className="w-4 h-4 mr-2" /> Kanban
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4 mr-2" /> List
            </Button>
          </div>

          <Tabs defaultValue={projects[0].id.toString()} className="w-full mt-6">
            <TabsList>
              {projects.map((project) => (
                <TabsTrigger key={project.id} value={project.id.toString()}>
                  {project.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {projects.map((project) => (
              <TabsContent key={project.id} value={project.id.toString()}>
                <Card className="rounded-2xl shadow-md mt-4">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-gray-700">
                      {project.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {viewMode === "kanban" ? (
                      <KanbanBoard tasks={project.tasks} projectId={project.id} />
                    ) : (
                      <TaskList tasks={project.tasks} />
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      )}

      {role === "developer" && (
        <div>
          <h1 className="text-xl font-bold mb-4">My Projects</h1>
          <Tabs defaultValue={projects[0].id.toString()} className="w-full">
            <TabsList className="bg-gray-300 flex gap-2 max-w-max shadow-md">
              {projects.map((project) => (
                <TabsTrigger className="bg-gray-200 font-semibold" key={project.id} value={project.id.toString()}>
                  {project.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {projects.map((project) => (
              <TabsContent key={project.id} value={project.id.toString()}>
                <Card className="rounded-2xl shadow-none border-none mt-4">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-gray-700">
                      {project.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 mb-4">
                      <Button
                        variant={viewMode === "kanban" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("kanban")}
                      >
                        <LayoutGrid className="w-4 h-4 mr-2" /> Kanban
                      </Button>
                      <Button
                        variant={viewMode === "list" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("list")}
                      >
                        <List className="w-4 h-4 mr-2" /> List
                      </Button>
                    </div>
                    {viewMode === "kanban" ? (
                      <KanbanBoard tasks={project.tasks} projectId={project.id} />
                    ) : (
                      <TaskList tasks={project.tasks} />
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      )}

      {role === "admin" && (
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">All Projects</h1>
            <Button variant="default">+ New Project</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {project.map((project) => (
              <Card key={project.id} className="rounded-2xl shadow hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold">{project.name}</CardTitle>
                    <CardDescription>Owner: {project.owner}</CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-5 h-5 text-gray-500" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-500">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Status</span>
                    <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Due Date</span>
                    <span className="text-sm font-semibold text-gray-800">{project.dueDate}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectManagement;
