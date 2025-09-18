import { useState } from "react";
import { FaBell } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ReportManagement = () => {
  const [activeTab, setActiveTab] = useState("Monthly");

  const tabs = ["Monthly", "Quarterly", "Yearly", "All"];
  const summary = [
    { label: "Total Claimed", value: "₹25,000" },
    { label: "Pending Approval", value: "₹8,000" },
    { label: "Approved", value: "₹12,000" },
    { label: "Rejected", value: "₹5,000" },
  ];
  const expenses = [
    {
      id: 1,
      title: "Figma Subscription",
      amount: 5000,
      date: "2025-09-01",
      category: "Software & Tools",
      status: "Approved",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/1024px-Amazon_Web_Services_Logo.svg.png"
    },
    {
      id: 2,
      title: "AWS Hosting",
      amount: 1200,
      date: "2025-09-10",
      category: "Cloud Services",
      status: "Pending",
      img: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg"
    },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-md font-bold">Expenses</h1>
        <div className="flex items-center gap-4">
          <Button size="sm">+ Add Expense</Button>
          <FaBell className="text-lg cursor-pointer" />
        </div>
      </div>

      {/* Summary Boxes */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {summary.map((item, idx) => (
          <div
            key={idx}
            className="border rounded-lg p-4 text-center shadow-sm"
          >
            <h3 className="text-md font-semibold">{item.label}</h3>
            <p className="text-sm font-medium mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Manage Expenses + Tabs */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-md font-semibold">Manage Expenses</h2>
        <div className="flex gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-md text-sm transition ${
                activeTab === tab
                  ? "bg-black text-white"
                  : "border hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <Table>
        <TableCaption className="text-sm">
          A list of your recent expenses
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox />
            </TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {expenses.map((expense) => (
            <TableRow key={expense.id}>
              <TableCell>
                <Checkbox />
              </TableCell>
              <TableCell className="text-sm flex gap-2 items-center"><div className="w-8 h-8 bg-gray-200 rounded-full flex justify-center items-center">
              <img className="w-6 h-6 object-contain" src={expense.img} alt="" /></div>{expense.title}</TableCell>
              <TableCell className="text-sm">₹{expense.amount}</TableCell>
              <TableCell className="text-sm">{expense.date}</TableCell>
              <TableCell className="text-sm">{expense.category}</TableCell>
              <TableCell
                className={`text-sm font-medium ${
                  expense.status === "Approved"
                    ? "text-green-600"
                    : expense.status === "Pending"
                    ? "text-yellow-600"
                    : "text-red-600"
                }`}
              >
                {expense.status}
              </TableCell>
              <TableCell className="text-sm space-x-2">
                <button className="text-blue-600 hover:underline">Edit</button>
                <button className="text-red-600 hover:underline">Delete</button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ReportManagement;
