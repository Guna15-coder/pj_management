import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, IdCard, Calendar } from "lucide-react";

const Profile = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* LEFT SECTION */}
      <div className="lg:col-span-2 space-y-6">
        {/* Profile Header */}
        <Card className="rounded-2xl shadow-md">
          <CardContent className="flex items-center gap-6 p-6">
            <Avatar className="h-24 w-24 ring-2 ring-gray-200 shadow">
              <AvatarImage src="https://via.placeholder.com/150" alt="Profile" />
              <AvatarFallback>GU</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Guna</h2>
              <p className="text-gray-500 text-sm">User ID: #10234</p>
            </div>
          </CardContent>
        </Card>

        {/* Personal Details */}
        <Card className="rounded-2xl shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-700">
              Personal Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-gray-700">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-gray-500" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-gray-500" />
              <span>guna@example.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-gray-500" />
              <span>123, Chennai, India</span>
            </div>
            <div className="flex items-center gap-3">
              <IdCard className="h-5 w-5 text-gray-500" />
              <span>National ID: AB1234567</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-gray-500" />
              <span>Date of Birth: 1995-05-12</span>
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-medium text-gray-600">Title</p>
                <p>Software Developer</p>
              </div>
              <div>
                <p className="font-medium text-gray-600">Hire Date</p>
                <p>2023-04-10</p>
              </div>
              <div>
                <p className="font-medium text-gray-600">Employee ID</p>
                <p>#EMP5678</p>
              </div>
              <div>
                <p className="font-medium text-gray-600">Department</p>
                <p>Engineering</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* RIGHT SECTION */}
      <div className="space-y-6">
        {/* Job Information */}
        <Card className="rounded-2xl shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-700">
              Job Information
            </CardTitle>
            <Button size="sm">Add Info</Button>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-gray-700">
            <div>
              <p className="font-medium text-gray-600">Projects Worked On</p>
              <ul className="list-disc list-inside">
                <li>
                  Project A – <span className="text-gray-500">Department: Engineering</span>
                </li>
                <li>
                  Project B – <span className="text-gray-500">Division: Web Apps</span>
                </li>
              </ul>
            </div>
            <Separator />
            <div>
              <p className="font-medium text-gray-600">Manager</p>
              <p>John Doe</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Hire Date</p>
              <p>2023-04-10</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Location</p>
              <p>Chennai Office</p>
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card className="rounded-2xl shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-700">
              Additional Notes
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-gray-600">
            Add any other relevant details about the employee here, such as
            certifications, skills, or accomplishments.
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
