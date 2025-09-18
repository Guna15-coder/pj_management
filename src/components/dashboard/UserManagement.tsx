import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FaPlus } from "react-icons/fa";

const dummyUsers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "Active", joinedDate: new Date().toDateString() },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Project Manager", status: "Active", joinedDate: new Date().toDateString() },
  { id: 3, name: "Charlie Davis", email: "charlie@example.com", role: "Developer", status: "Inactive", joinedDate: new Date().toDateString() },
  { id: 4, name: "Diana Prince", email: "diana@example.com", role: "Developer", status: "Active", joinedDate: new Date().toDateString() },
  { id: 5, name: "Ethan Hunt", email: "ethan@example.com", role: "Tester", status: "Inactive", joinedDate: new Date().toDateString() },
];

const roles = ["All", "Admin", "Project Manager", "Developer", "Tester"];
const statuses = ["Active", "Inactive"];

const UserManagement = () => {
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [extraFilter, setExtraFilter] = useState({ department: "" });

  const filteredUsers = dummyUsers.filter((user) => {
    const matchRole = roleFilter === "All" || user.role === roleFilter;
    const matchStatus = statusFilter === "All" || user.status === statusFilter;
    const matchSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchDept =
      !extraFilter.department ||
      user.email.toLowerCase().includes(extraFilter.department.toLowerCase());
    return matchRole && matchStatus && matchSearch && matchDept;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <p className="text-sm text-gray-500 mt-2">
          Manage your team members and their account permissions here.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        {/* Role Filter */}
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by Role" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            {roles.map((role) => (
              <SelectItem key={role} value={role}>
                {role}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by Status" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            {statuses.map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Search */}
        <Input
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-[200px]"
        />

        {/* Add Filter Popover */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="link" className="cursor-pointer flex items-center gap-1"><FaPlus /> Add Filter</Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 bg-white">
            <div className="flex flex-col gap-3">
              <h3 className="font-semibold text-gray-800">More Filters</h3>
              <label className="text-sm text-gray-600">
                Department (by email domain):
              </label>
              <Input
                placeholder="e.g. @example.com"
                value={extraFilter.department}
                onChange={(e) =>
                  setExtraFilter({ ...extraFilter, department: e.target.value })
                }
              />
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-md border border-gray-200 shadow-sm bg-gray-50">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Joined Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-t hover:bg-white transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3 font-medium">{user.id}</td>
                  <td className="px-4 py-3">{user.name}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.role}</td>
                  <td className="px-4 py-3">
                    <Badge
                    variant={"outline"}
                      className="border border-gray-300 w-[80px] flex items-center gap-2"
                    >
                      <span className={`w-2 h-2 rounded-full ${user.status === "Active" ? "bg-green-500" : "bg-red-500"}`}></span>
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">{user.joinedDate}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-6 text-gray-500 italic"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
