import React from "react";
import { useTheme } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";


export default function ThemeToggle() {
const { theme, toggleTheme } = useTheme();


return (
<button
onClick={toggleTheme}
aria-label="Toggle Dark Mode"
className="p-2 rounded-full border border-gray-300 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-800 transition flex items-center justify-center"
>
{theme === "light" ? (
<Moon className="w-5 h-5" />
) : (
<Sun className="w-5 h-5" />
)}
</button>
);
}