import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useOutletContext } from "react-router-dom";
import CustomSwitch from "../CustomSwitch";

interface Permission {
  key: string;
  label: string;
  enabled: boolean;
}

interface PermissionCategory {
  category: string;
  permissions: Permission[];
}

const initialPermissions: PermissionCategory[] = [
  {
    category: "User Management",
    permissions: [
      { key: "addUser", label: "Add New User", enabled: true },
      { key: "editUser", label: "Edit Existing Users", enabled: true },
      { key: "deleteUser", label: "Delete Users", enabled: false },
      { key: "assignRoles", label: "Assign Roles to Users", enabled: true },
    ],
  },
  {
    category: "Projects",
    permissions: [
      { key: "createProject", label: "Create New Projects", enabled: true },
      { key: "editProject", label: "Edit Project Details", enabled: true },
      { key: "deleteProject", label: "Delete Projects", enabled: false },
      { key: "viewReports", label: "View Project Reports", enabled: true },
    ],
  },
  {
    category: "Reports",
    permissions: [
      { key: "generateReports", label: "Generate Reports", enabled: true },
      { key: "downloadReports", label: "Download Reports", enabled: true },
      { key: "shareReports", label: "Share Reports with Others", enabled: false },
    ],
  },
  {
    category: "System Settings",
    permissions: [
      { key: "changeTheme", label: "Change Theme", enabled: true },
      { key: "updateSettings", label: "Update System Settings", enabled: true },
      { key: "manageIntegrations", label: "Manage Integrations", enabled: false },
    ],
  },
];

const Roles = () => {

  const { role } = useOutletContext<{ role: string }>();
  const [permissions, setPermissions] = useState(initialPermissions);

  const togglePermission = (categoryIndex: number, permIndex: number) => {
    const updated = [...permissions];
    updated[categoryIndex].permissions[permIndex].enabled =
      !updated[categoryIndex].permissions[permIndex].enabled;
    setPermissions(updated);
  };

  const handleSave = () => {
    console.log("Saved Permissions:", permissions);
    // Integrate your API or Supabase update logic here
  };

  if (role !== "admin") {
    return (
      <div className="text-gray-600 text-center mt-10">
        Access Denied. Admins only.
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <Card className="shadow-xl rounded-2xl border-none">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-800">
            Roles & Permissions
          </CardTitle>
          <CardDescription className="text-gray-500">
            Toggle permissions for admin-level actions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={permissions[0].category}>
            <TabsList className="mb-6 shadow rounded-lg bg-white">
              {permissions.map((cat) => (
                <TabsTrigger key={cat.category} value={cat.category}>
                  {cat.category}
                </TabsTrigger>
              ))}
            </TabsList>

            {permissions.map((cat, catIndex) => (
              <TabsContent key={cat.category} value={cat.category}>
                <div className="space-y-4">
                  {cat.permissions.map((perm, permIndex) => (
                    <div
                      key={perm.key}
                      className="flex items-center justify-between bg-white shadow-md rounded-xl px-5 py-4 hover:shadow-lg transition-shadow"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          {perm.label}
                        </p>
                        <p className="text-sm text-gray-500">{perm.key}</p>
                      </div>
                      <CustomSwitch
                        checked={perm.enabled}
                        onChange={() => togglePermission(catIndex, permIndex)}
                      />


                    </div>
                  ))}
                </div>
                <Separator className="my-6" />
                <div className="flex justify-end">
                  <Button onClick={handleSave} className="px-6">
                    Save Changes
                  </Button>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Roles;
