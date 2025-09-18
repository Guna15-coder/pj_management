import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreVertical } from "lucide-react";

// Helper: format date to YYYY-MM-DD
const formatDate = (date) => date.toISOString().split("T")[0];

// Helper: get week dates for timeline
const getWeekDates = (selectedDate) => {
  const date = new Date(selectedDate);
  const dayOfWeek = date.getDay();
  const startOfWeek = new Date(date);
  startOfWeek.setDate(date.getDate() - dayOfWeek);
  
  const weekDates = [];
  for (let i = 0; i < 7; i++) {
    const weekDate = new Date(startOfWeek);
    weekDate.setDate(startOfWeek.getDate() + i);
    weekDates.push({
      date: formatDate(weekDate),
      dayName: weekDate.toLocaleDateString('en', { weekday: 'short' }).toUpperCase(),
      dayNumber: weekDate.getDate()
    });
  }
  return weekDates;
};

const Calendar = ({ role = "project_manager" }) => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(formatDate(today));

  const [meetings, setMeetings] = useState([
    {
      id: 1,
      title: "Plan project launch",
      date: "2024-09-16T10:15:00",
      tag: "Research",
      priority: "Low",
      members: 3,
    },
    {
      id: 2,
      title: "Develop marketing strategy",
      date: "2024-09-17T08:00:00",
      tag: "Research",
      priority: "Medium",
      members: 2,
    },
    {
      id: 3,
      title: "Design user interface",
      date: "2024-09-18T15:45:00",
      tag: "Design Process",
      priority: "High",
      members: 4,
    },
    {
      id: 4,
      title: "Outline content structure",
      date: "2024-09-20T10:15:00",
      tag: "Research",
      priority: "High",
      members: 2,
    },
    {
      id: 5,
      title: "Product market research",
      date: "2024-09-16T09:30:00",
      tag: "Research",
      priority: "Low",
      members: 3,
    },
    {
      id: 6,
      title: "Review team progress",
      date: "2024-09-22T10:30:00",
      tag: "Research",
      priority: "High",
      members: 4,
    },
  ]);

  // Get week dates for timeline
  const weekDates = getWeekDates(selectedDate);

  // Filter meetings for selected week
  const weekMeetings = meetings.filter(meeting => {
    const meetingDate = formatDate(new Date(meeting.date));
    return weekDates.some(day => day.date === meetingDate);
  });

  // Group meetings by date
  const meetingsByDate = weekMeetings.reduce((acc, meeting) => {
    const date = formatDate(new Date(meeting.date));
    if (!acc[date]) acc[date] = [];
    acc[date].push(meeting);
    return acc;
  }, {});

  // Get all days for current month
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else setCurrentMonth((m) => m - 1);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else setCurrentMonth((m) => m + 1);
  };

  const handleDateClick = (day) => {
    const dateStr = formatDate(new Date(currentYear, currentMonth, day));
    setSelectedDate(dateStr);
  };

  const handleAddMeeting = () => {
    const title = prompt("Enter meeting title:");
    const dateStr = prompt("Enter date/time (YYYY-MM-DD HH:mm):", selectedDate + " 10:00");
    if (!title || !dateStr) return;
    const date = new Date(dateStr.replace(" ", "T"));
    setMeetings((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        title,
        date: date.toISOString(),
        tag: "General",
        priority: "Low",
        members: 1,
      },
    ]);
    setSelectedDate(formatDate(date));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-800 border-red-200";
      case "Medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default: return "bg-green-100 text-green-800 border-green-200";
    }
  };

  const getTagColor = (tag) => {
    switch (tag) {
      case "Design Process": return "bg-purple-100 text-purple-800 border-purple-200";
      case "Research": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="flex gap-6 p-6 bg-gray-50 min-h-screen">
      {/* Left Calendar */}
      <div className="flex-1 max-w-md">
        <Card className="rounded-2xl shadow-sm border-0 bg-white">
          <CardHeader className="flex flex-row justify-between items-center pb-4">
            <CardTitle className="text-xl font-semibold text-gray-900">
              {monthNames[currentMonth]} {currentYear}
            </CardTitle>
            <div className="flex gap-1">
              <Button size="sm" variant="outline" onClick={handlePrevMonth} className="h-8 w-8 p-0 rounded-lg border-gray-200">
                ◀
              </Button>
              <Button size="sm" variant="outline" onClick={handleNextMonth} className="h-8 w-8 p-0 rounded-lg border-gray-200">
                ▶
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-500 mb-3">
              {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                <div key={d} className="py-2">
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-sm">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} className="py-3" />
              ))}
              {daysArray.map((day) => {
                const dateStr = formatDate(new Date(currentYear, currentMonth, day));
                const isToday = formatDate(today) === dateStr;
                const isSelected = selectedDate === dateStr;
                const hasMeeting = meetings.some(m => formatDate(new Date(m.date)) === dateStr);
                
                return (
                  <div
                    key={day}
                    onClick={() => handleDateClick(day)}
                    className={`py-3 rounded-lg cursor-pointer transition-all duration-200 relative ${
                      isSelected 
                        ? "bg-purple-500 text-white shadow-md" 
                        : isToday 
                        ? "bg-purple-100 text-purple-700 font-medium" 
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {day}
                    {hasMeeting && !isSelected && (
                      <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Section */}
      <div className="flex-[2] space-y-6">
        {/* Add Meeting Button */}
        {role === "project_manager" && (
          <div className="flex justify-end">
            <Button onClick={handleAddMeeting} className="bg-purple-500 hover:bg-purple-600 text-white rounded-lg px-6">
              + Add Meeting
            </Button>
          </div>
        )}

        {/* Timeline */}
        <Card className="rounded-2xl shadow-sm border-0 bg-white overflow-hidden">
          <CardContent className="p-0">
            {/* Week Header */}
            <div className="grid grid-cols-7 border-b border-gray-100">
              {weekDates.map((day, index) => (
                <div key={day.date} className="p-4 text-center border-r border-gray-100 last:border-r-0 bg-gray-50">
                  <div className="text-xs font-medium text-gray-600 mb-1">{day.dayName}</div>
                  <div className={`text-lg font-semibold ${
                    formatDate(today) === day.date ? 'text-purple-600' : 'text-gray-900'
                  }`}>
                    {day.dayNumber}
                  </div>
                </div>
              ))}
            </div>

            {/* Timeline Content */}
            <div className="relative min-h-[400px]">
              {/* Vertical timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-red-300 transform -translate-x-px"></div>

              {/* Meeting cards */}
              <div className="grid grid-cols-7 h-full">
                {weekDates.map((day, dayIndex) => {
                  const dayMeetings = meetingsByDate[day.date] || [];
                  
                  return (
                    <div key={day.date} className="relative border-r border-gray-100 last:border-r-0 p-2">
                      {dayMeetings.map((meeting, meetingIndex) => {
                        const time = new Date(meeting.date);
                        const topOffset = 60 + (meetingIndex * 140); // Stagger meetings vertically
                        
                        return (
                          <div
                            key={meeting.id}
                            className="absolute bg-white rounded-xl shadow-sm border border-gray-200 p-3 w-[calc(100%-8px)] hover:shadow-md transition-shadow duration-200"
                            style={{ top: `${topOffset}px` }}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-medium text-gray-900 text-sm leading-tight pr-2">
                                {meeting.title}
                              </h4>
                              <Button variant="ghost" size="sm" className="h-4 w-4 p-0 text-gray-400 hover:text-gray-600">
                                <MoreVertical className="h-3 w-3" />
                              </Button>
                            </div>
                            
                            <p className="text-xs text-gray-500 mb-3">
                              {time.toLocaleDateString('en', { 
                                month: 'short', 
                                day: 'numeric', 
                                year: 'numeric' 
                              })} at {time.toLocaleTimeString('en', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </p>
                            
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={`text-xs px-2 py-1 ${getTagColor(meeting.tag)}`}>
                                {meeting.tag}
                              </Badge>
                              <Badge className={`text-xs px-2 py-1 ${getPriorityColor(meeting.priority)}`}>
                                {meeting.priority}
                              </Badge>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              {Array.from({ length: Math.min(meeting.members, 3) }).map((_, i) => (
                                <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-white -ml-1 first:ml-0"></div>
                              ))}
                              {meeting.members > 3 && (
                                <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white -ml-1 flex items-center justify-center">
                                  <span className="text-xs text-gray-600 font-medium">+{meeting.members - 3}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Calendar;