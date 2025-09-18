import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type User = {
  id: number;
  person: string;
  email: string;
  country: string;
  startDate: string;
  type: "Fulltime" | "Parttime";
  jobTitle: string;
  status: string;
};

const TeamMembers = () => {
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      person: "John Doe",
      email: "john@example.com",
      country: "USA",
      startDate: "2024-05-10",
      type: "Fulltime",
      jobTitle: "Developer",
      status: "Active",
    },
    {
      id: 2,
      person: "Jane Smith",
      email: "jane@example.com",
      country: "Canada",
      startDate: "2023-11-22",
      type: "Parttime",
      jobTitle: "Designer",
      status: "Inactive",
    },
  ]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const [newUser, setNewUser] = useState<Omit<User, "id">>({
    person: "",
    email: "",
    country: "",
    startDate: "",
    type: "Fulltime",
    jobTitle: "",
    status: "Active",
  });

  const filteredUsers = users.filter(
    (user) =>
      user.person.toLowerCase().includes(filter.toLowerCase()) ||
      user.email.toLowerCase().includes(filter.toLowerCase()) ||
      user.country.toLowerCase().includes(filter.toLowerCase()) ||
      user.jobTitle.toLowerCase().includes(filter.toLowerCase()) ||
      user.status.toLowerCase().includes(filter.toLowerCase())
  );

  const handleAddUser = () => {
    if (!newUser.person || !newUser.email || !newUser.country || !newUser.startDate) return;
    setUsers((prev) => [
      ...prev,
      { ...newUser, id: Date.now() },
    ]);
    setNewUser({
      person: "",
      email: "",
      country: "",
      startDate: "",
      type: "Fulltime",
      jobTitle: "",
      status: "Active",
    });
    setDialogOpen(false);
  };

  return (
    <div className="mt-10">
      {/* Filter + Add Button */}
      <div className="flex justify-between items-center mb-6">
        <Input
          placeholder="Filter by person, email, country, job title, or status"
          className="max-w-xs"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add User</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
              <DialogDescription>Fill in the details to add a new team member.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-3 mt-4">
              <Input
                placeholder="Person Name"
                value={newUser.person}
                onChange={(e) => setNewUser({ ...newUser, person: e.target.value })}
              />
              <Input
                placeholder="Email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              />
              <Input
                placeholder="Country"
                value={newUser.country}
                onChange={(e) => setNewUser({ ...newUser, country: e.target.value })}
              />
              <Input
                type="date"
                value={newUser.startDate}
                onChange={(e) => setNewUser({ ...newUser, startDate: e.target.value })}
              />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">{newUser.type}</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {["Fulltime", "Parttime"].map((type) => (
                    <DropdownMenuItem
                      key={type}
                      onClick={() => setNewUser({ ...newUser, type: type as User["type"] })}
                    >
                      {type}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Input
                placeholder="Job Title"
                value={newUser.jobTitle}
                onChange={(e) => setNewUser({ ...newUser, jobTitle: e.target.value })}
              />
              <Input
                placeholder="Status (Active/Inactive)"
                value={newUser.status}
                onChange={(e) => setNewUser({ ...newUser, status: e.target.value })}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleAddUser}>Add</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Person</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Country</TableHead>
            <TableHead>Start Date</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Job Title</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredUsers.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-gray-500">
                No users found.
              </TableCell>
            </TableRow>
          ) : (
            filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.person}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.country}</TableCell>
                <TableCell>{user.startDate}</TableCell>
                <TableCell>{user.type}</TableCell>
                <TableCell>{user.jobTitle}</TableCell>
                <TableCell>{user.status}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default TeamMembers;
