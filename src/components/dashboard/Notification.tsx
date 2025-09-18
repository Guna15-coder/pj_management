import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type NotificationItem = {
  id: number;
  title: string;
  message: string;
  time: string;
  type: "info" | "warning" | "success";
};

const Notification = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 1,
      title: "New Task Assigned",
      message: "You’ve been assigned to the Design Homepage task.",
      time: "2 min ago",
      type: "info",
    },
    {
      id: 2,
      title: "Meeting Reminder",
      message: "Your meeting with the product team starts at 3 PM.",
      time: "30 min ago",
      type: "warning",
    },
    {
      id: 3,
      title: "Task Completed",
      message: "Fix Login Bug has been marked as completed.",
      time: "1 hr ago",
      type: "success",
    },
  ]);

  const clearNotifications = () => setNotifications([]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "info":
        return "bg-blue-100 text-blue-700";
      case "warning":
        return "bg-yellow-100 text-yellow-700";
      case "success":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="mt-8 max-w-3xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">Notifications</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={clearNotifications}
          disabled={notifications.length === 0}
        >
          Clear All
        </Button>
      </div>

      {notifications.length === 0 ? (
        <div className="text-center text-gray-500">No notifications</div>
      ) : (
        <div className="flex flex-col gap-4">
          {notifications.map((notif) => (
            <Card
              key={notif.id}
              className="hover:shadow-md transition-shadow cursor-pointer"
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-bold">
                    {notif.title}
                  </CardTitle>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${getTypeColor(
                      notif.type
                    )}`}
                  >
                    {notif.type}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">{notif.message}</p>
                <CardDescription className="text-sm text-gray-500">
                  {notif.time}
                </CardDescription>
              </CardContent>

            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notification;
