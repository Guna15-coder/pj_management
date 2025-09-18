import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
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
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";

type Task = {
  id: number;
  title: string;
  description: string;
  deadline: string;
  status: string;
};

type Meeting = {
  id: number;
  title: string;
  time: string;
  description: string;
};

const Tasks = () => {
  const { role } = useOutletContext<{ role: string }>();

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Design Homepage",
      description: "Create wireframes and UI for homepage layout.",
      deadline: "2025-09-25",
      status: "In Progress",
    },
    {
      id: 2,
      title: "Fix Login Bug",
      description: "Resolve authentication redirect issue for returning users.",
      deadline: "2025-09-20",
      status: "Pending",
    },
  ]);

  const [meetings] = useState<Meeting[]>([
    { id: 1, title: "Sprint Planning", time: "10:00 AM", description: "Plan next sprint" },
    { id: 2, title: "Client Review", time: "2:00 PM", description: "Review progress with client" },
    { id: 3, title: "Team Retrospective", time: "5:00 PM", description: "Discuss improvements" },
  ]);

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    deadline: "",
  });

  const handleStatusChange = (id: number, status: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setSheetOpen(true);
  };

  const handleTaskSave = () => {
    if (selectedTask) {
      setTasks((prev) =>
        prev.map((t) => (t.id === selectedTask.id ? selectedTask : t))
      );
    }
    setSheetOpen(false);
  };

  const handleAddTask = () => {
    if (!newTask.title.trim() || !newTask.deadline.trim()) return;
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: newTask.title.trim(),
        description: newTask.description.trim(),
        deadline: newTask.deadline.trim(),
        status: "Pending",
      },
    ]);
    setNewTask({ title: "", description: "", deadline: "" });
    setDialogOpen(false);
  };

  return (
    <div className="mt-6">
      {role === "project_manager" && (
        <>
          {/* Add Task Button */}
          <div className="mb-6">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>Add Task</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Create New Task</DialogTitle>
                  <DialogDescription>
                    Fill in the details to add a new task.
                  </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-4 mt-4">
                  <Input
                    placeholder="Task Title"
                    value={newTask.title}
                    onChange={(e) =>
                      setNewTask((prev) => ({ ...prev, title: e.target.value }))
                    }
                  />
                  <Textarea
                    placeholder="Description"
                    value={newTask.description}
                    onChange={(e) =>
                      setNewTask((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                  />
                  <Input
                    type="date"
                    value={newTask.deadline}
                    onChange={(e) =>
                      setNewTask((prev) => ({
                        ...prev,
                        deadline: e.target.value,
                      }))
                    }
                  />
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddTask}>Save</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Two-Column Layout */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Column: Tasks */}
            <div className="flex-[3] flex flex-col gap-4">
              {tasks.length === 0 && (
                <div className="text-gray-500 text-sm">No tasks available.</div>
              )}
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-gray-100 rounded-2xl p-4 hover:shadow-md cursor-pointer"
                  onClick={() => handleTaskClick(task)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold">{task.title}</h2>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="sm" variant="outline">
                          {task.status}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        {["Pending", "In Progress", "Completed"].map((status) => (
                          <DropdownMenuItem
                            key={status}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatusChange(task.id, status);
                            }}
                          >
                            {status}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                  <p className="text-xs text-gray-500">
                    Deadline: {new Date(task.deadline).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Column: Calendar + Meetings */}
            <div className="flex-[1] flex flex-col gap-4">
              {/* Calendar */}
              <div className="bg-white rounded-2xl shadow p-4">
                <h3 className="text-md font-semibold mb-3">Calendar</h3>
                <div className="flex justify-center">
                  <Calendar className="rounded-lg border p-2" />
                </div>
              </div>

              {/* Meetings */}
              <div className="bg-white rounded-2xl shadow p-4">
                <h3 className="text-md font-semibold mb-3">Meetings</h3>
                <div className="flex flex-col gap-3">
                  {meetings.map((meeting) => (
                    <div
                      key={meeting.id}
                      className="bg-gray-100 rounded-xl p-3 hover:shadow"
                    >
                      <p className="text-sm font-medium">{meeting.title}</p>
                      <p className="text-xs text-gray-500">{meeting.time}</p>
                      <p className="text-xs text-gray-600">
                        {meeting.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar (Sheet) for Editing */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetContent className="w-[400px] sm:w-[500px]">
              <SheetHeader>
                <SheetTitle>Edit Task</SheetTitle>
                <SheetDescription>
                  Modify the details of your selected task below.
                </SheetDescription>
              </SheetHeader>
              {selectedTask && (
                <div className="mt-4 flex flex-col gap-4">
                  <Input
                    value={selectedTask.title}
                    onChange={(e) =>
                      setSelectedTask({ ...selectedTask, title: e.target.value })
                    }
                    placeholder="Title"
                  />
                  <Textarea
                    value={selectedTask.description}
                    onChange={(e) =>
                      setSelectedTask({
                        ...selectedTask,
                        description: e.target.value,
                      })
                    }
                    placeholder="Description"
                  />
                  <Input
                    type="date"
                    value={selectedTask.deadline}
                    onChange={(e) =>
                      setSelectedTask({
                        ...selectedTask,
                        deadline: e.target.value,
                      })
                    }
                  />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline">{selectedTask.status}</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {["Pending", "In Progress", "Completed"].map((status) => (
                        <DropdownMenuItem
                          key={status}
                          onClick={() =>
                            setSelectedTask({ ...selectedTask, status })
                          }
                        >
                          {status}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setSheetOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleTaskSave}>Save</Button>
                  </div>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </>
      )}

      {role === "admin" && (
        <div className="text-lg font-bold mt-6">{role}</div>
      )}
    </div>
  );
};

export default Tasks;
