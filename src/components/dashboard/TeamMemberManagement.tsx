import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select";
import {
  ChevronDown,
  ChevronRight,
  UserPlus,
  Trash2,
  Search,
  Users,
  Briefcase,
  Mail,
  Phone,
  MoreHorizontal,
  Filter
} from "lucide-react";

type TeamMember = {
  id: number;
  name: string;
  role: string;
  email?: string;
  status: "active" | "inactive";
  joinDate: string;
};

type Project = {
  id: number;
  name: string;
  description: string;
  status: "active" | "completed" | "on-hold";
  members: TeamMember[];
  deadline: string;
};

const TeamMemberManagement: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      name: "Website Redesign",
      description: "Complete overhaul of the company website with modern design",
      status: "active",
      deadline: "2024-12-15",
      members: [
        {
          id: 1,
          name: "Alice Johnson",
          role: "Frontend Developer",
          email: "alice@company.com",
          status: "active",
          joinDate: "2024-01-15"
        },
        {
          id: 2,
          name: "Bob Smith",
          role: "Backend Developer",
          email: "bob@company.com",
          status: "active",
          joinDate: "2024-02-01"
        },
        {
          id: 5,
          name: "Emma Wilson",
          role: "UI/UX Designer",
          email: "emma@company.com",
          status: "inactive",
          joinDate: "2024-01-20"
        },
      ],
    },
    {
      id: 2,
      name: "Mobile App",
      description: "Native mobile application for iOS and Android platforms",
      status: "active",
      deadline: "2024-11-30",
      members: [
        {
          id: 3,
          name: "Charlie Brown",
          role: "UI/UX Designer",
          email: "charlie@company.com",
          status: "active",
          joinDate: "2024-03-10"
        },
        {
          id: 4,
          name: "David Lee",
          role: "QA Tester",
          email: "david@company.com",
          status: "active",
          joinDate: "2024-02-15"
        },
      ],
    },
    {
      id: 3,
      name: "API Integration",
      description: "Third-party API integration for enhanced functionality",
      status: "completed",
      deadline: "2024-09-15",
      members: [
        {
          id: 6,
          name: "Frank Miller",
          role: "Backend Developer",
          email: "frank@company.com",
          status: "active",
          joinDate: "2024-01-05"
        },
      ],
    },
  ]);

  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberRole, setNewMemberRole] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const toggleProject = (id: number) => {
    setExpandedProject(expandedProject === id ? null : id);
  };

  const openAddMemberDialog = (projectId: number) => {
    setSelectedProject(projectId);
    setIsDialogOpen(true);
  };

  const addMember = () => {
    if (!newMemberName || !newMemberRole || selectedProject === null) return;

    setProjects((prev) =>
      prev.map((project) =>
        project.id === selectedProject
          ? {
            ...project,
            members: [
              ...project.members,
              {
                id: Date.now(),
                name: newMemberName,
                role: newMemberRole,
                email: newMemberEmail,
                status: "active" as const,
                joinDate: new Date().toISOString().split('T')[0],
              },
            ],
          }
          : project
      )
    );

    setNewMemberName("");
    setNewMemberRole("");
    setNewMemberEmail("");
    setIsDialogOpen(false);
  };

  const removeMember = (projectId: number, memberId: number) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? {
            ...project,
            members: project.members.filter((m) => m.id !== memberId),
          }
          : project
      )
    );
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800 border-green-200";
      case "inactive": return "bg-red-100 text-red-800 border-red-200";
      case "completed": return "bg-blue-100 text-blue-800 border-blue-200";
      case "on-hold": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Frontend Developer": return "bg-purple-100 text-purple-800 border-purple-200";
      case "Backend Developer": return "bg-indigo-100 text-indigo-800 border-indigo-200";
      case "UI/UX Designer": return "bg-pink-100 text-pink-800 border-pink-200";
      case "QA Tester": return "bg-orange-100 text-orange-800 border-orange-200";
      case "Project Manager": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const filteredProjects = projects
    .filter(project => statusFilter === "all" || project.status === statusFilter)
    .map((project) => ({
      ...project,
      members: project.members.filter((member) =>
        member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.role.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }));

  const totalMembers = projects.reduce((sum, project) => sum + project.members.length, 0);
  const activeProjects = projects.filter(p => p.status === "active").length;

  return (
    <div className="min-h-screen">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Team Management</h1>
              <p className="text-gray-600 text-xs mt-1">Manage your project teams and members</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                <Users className="w-4 h-4 mr-1" />
                {totalMembers} Members
              </Badge>
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                <Briefcase className="w-4 h-4 mr-1" />
                {activeProjects} Active Projects
              </Badge>
            </div>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search team members or roles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-gray-200 focus:border-blue-300"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Projects</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-4">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="shadow-sm border-0 bg-white hover:shadow-md transition-all duration-200">
              <CardHeader
                className="cursor-pointer hover:bg-gray-50 transition-colors duration-200 rounded-t-lg"
                onClick={() => toggleProject(project.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      {expandedProject === project.id ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-xl font-semibold text-gray-900">
                          {project.name}
                        </CardTitle>
                        <Badge className={`${getStatusColor(project.status)} text-xs`}>
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mt-1">{project.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
                            <Avatar className="w-6 h-6"> {/* Reduced size */}
                              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                              <AvatarFallback className="text-xs">CN</AvatarFallback>
                            </Avatar>
                            <Avatar className="w-6 h-6">
                              <AvatarImage src="https://github.com/leerob.png" alt="@leerob" />
                              <AvatarFallback className="text-xs">LR</AvatarFallback>
                            </Avatar>
                            <Avatar className="w-6 h-6">
                              <AvatarImage src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
                              <AvatarFallback className="text-xs">ER</AvatarFallback>
                            </Avatar>
                          </div>
                        </span>
                        <span>Due: {new Date(project.deadline).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        openAddMemberDialog(project.id);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <UserPlus className="w-4 h-4 mr-1" />
                      Add Member
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {expandedProject === project.id && (
                <CardContent className="pt-0">
                  <Separator className="mb-6" />
                  {project.members.length === 0 ? (
                    <div className="text-center py-12">
                      <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg font-medium">No team members yet</p>
                      <p className="text-gray-400 text-sm">Add your first team member to get started</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {project.members.map((member) => (
                        <div
                          key={member.id}
                          className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200 group"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <Avatar className="w-10 h-10 ring-2 ring-blue-100">
                                <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white font-semibold">
                                  {getInitials(member.name)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-semibold text-gray-900">{member.name}</h4>
                                <Badge className={`${getRoleColor(member.role)} text-xs mt-1`}>
                                  {member.role}
                                </Badge>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeMember(project.id, member.id)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>

                          <div className="space-y-2 text-sm text-gray-600">
                            {member.email && (
                              <div className="flex items-center gap-2">
                                <Mail className="w-3 h-3" />
                                <span className="truncate">{member.email}</span>
                              </div>
                            )}
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-500">
                                Joined: {new Date(member.joinDate).toLocaleDateString()}
                              </span>
                              <Badge className={`${getStatusColor(member.status)} text-xs`}>
                                {member.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Add Member Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold">Add New Team Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <Input
                  placeholder="Enter member's full name"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  className="border-gray-200 focus:border-blue-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <Input
                  type="email"
                  placeholder="member@company.com"
                  value={newMemberEmail}
                  onChange={(e) => setNewMemberEmail(e.target.value)}
                  className="border-gray-200 focus:border-blue-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Role</label>
                <Select onValueChange={setNewMemberRole}>
                  <SelectTrigger className="border-gray-200 focus:border-blue-300">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Frontend Developer">Frontend Developer</SelectItem>
                    <SelectItem value="Backend Developer">Backend Developer</SelectItem>
                    <SelectItem value="UI/UX Designer">UI/UX Designer</SelectItem>
                    <SelectItem value="QA Tester">QA Tester</SelectItem>
                    <SelectItem value="Project Manager">Project Manager</SelectItem>
                    <SelectItem value="DevOps Engineer">DevOps Engineer</SelectItem>
                    <SelectItem value="Product Manager">Product Manager</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={addMember} disabled={!newMemberName || !newMemberRole} className="bg-blue-600 hover:bg-blue-700">
                Add Member
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default TeamMemberManagement;