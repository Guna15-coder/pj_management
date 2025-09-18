import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input"; // assuming you have ShadCN Input component
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

const Navbar = () => {
    return (
        <nav className="w-full bg-transparent  px-8 py-4 flex items-center justify-between">
            {/* Left section: title */}
            <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold" style={{ color: "#0e1020" }}>
                    My Task
                </h1>
            </div>

            {/* Middle section: search input */}
            <div className="flex-1 mx-8">
                <Input
                    type="text"
                    placeholder="Search tasks..."
                    className="w-full max-w-lg"
                />
            </div>

            {/* Right section: notifications and avatar */}
            <div className="flex items-center gap-6">
                <button className="relative text-gray-600 hover:text-gray-900">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                        />
                    </svg>
                    {/* notification badge */}
                    <span className="absolute top-0 right-0 inline-flex h-2 w-2 rounded-full bg-red-500"></span>
                </button>


                <Popover>
                    <PopoverTrigger><Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar></PopoverTrigger>
                    <PopoverContent className="w-32 mr-4 bg-white border-2 shadow-md transition-all">
                    <button className="py-2 hover:bg-gray-100 transition-all w-full" onClick={() => console.log("settings")}>Settings</button>
                    <button className="py-2 hover:bg-gray-100 transition-all w-full" onClick={() => console.log("Logout")}>Logout</button>
                    </PopoverContent>
                </Popover>
            </div>
        </nav>
    );
};

export default Navbar;
