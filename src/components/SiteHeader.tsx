import { useContext, useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";

import Dropdown from "./Dropdown";
import type { DropdownData } from "../types";
import { ThemeContext } from "../contexts/ThemeContext";



export default function SiteHeader() {
    const [showHeader, setShowHeader] = useState(false);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const datas: DropdownData[] = [
        {
            title: 'Home',
            content: [
                {
                    title: "Home Page 1",
                    context: "homePage",
                    num: 1,
                },
                {
                    title: "Home Page 2",
                    context: "homePage",
                    num: 2,
                },
                {
                    title: "Home Page 3",
                    context: "homePage",
                    num: 3,
                },
                {
                    title: "Home Page 4",
                    context: "homePage",
                    num: 4,
                },
            ]
        }, {
            title: 'About',
            content: [
                {
                    title: "About Page 1",
                    context: "aboutPage",
                    num: 1,
                },
                {
                    title: "About Page 2",
                    context: "aboutPage",
                    num: 2,
                },
                {
                    title: "About Page 3",
                    context: "aboutPage",
                    num: 3,
                },
                {
                    title: "About Page 4",
                    context: "aboutPage",
                    num: 4,
                },
            ]
        }, {
            title: 'Contact',
            content: [
                {
                    title: "Contact Page 1",
                    context: "contactPage",
                    num: 1,
                },
                {
                    title: "Contact Page 2",
                    context: "contactPage",
                    num: 2,
                },
                {
                    title: "Contact Page 3",
                    context: "contactPage",
                    num: 3,
                },
                {
                    title: "Contact Page 4",
                    context: "contactPage",
                    num: 4,
                },
            ]
        }, {
            title: 'Blog',
            content: [
                {
                    title: "Blog Page 1",
                    context: "blogPage",
                    num: 1,
                },
                {
                    title: "Blog Page 2",
                    context: "blogPage",
                    num: 2,
                },
                {
                    title: "Blog Page 3",
                    context: "blogPage",
                    num: 3,
                },
                {
                    title: "Blog Page 4",
                    context: "blogPage",
                    num: 4,
                },
            ]
        }, {
            title: 'Login',
            type: 'button',
            variant: 'secondary',
            content: [
                {
                    title: "Login Page 1",
                    context: "loginPage",
                    num: 1,
                },
                {
                    title: "Login Page 2",
                    context: "loginPage",
                    num: 2,
                },
                {
                    title: "Login Page 3",
                    context: "loginPage",
                    num: 3,
                },
                {
                    title: "Login Page 4",
                    context: "loginPage",
                    num: 4,
                },
            ]
        }, {
            title: 'Register',
            type: 'button',
            variant: 'primary',
            content: [
                {
                    title: "Register Page 1",
                    context: "registerPage",
                    num: 1,
                },
                {
                    title: "Register Page 2",
                    context: "registerPage",
                    num: 2,
                },
                {
                    title: "Register Page 3",
                    context: "registerPage",
                    num: 3,
                },
                {
                    title: "Register Page 4",
                    context: "registerPage",
                    num: 4,
                },
            ]
        }
    ];

    function handleThemeToggle() {
        const theme = localStorage.getItem("theme");
        if (theme) {
            toggleTheme("light");
            localStorage.removeItem("theme")
        } else {
            toggleTheme("dark");
            localStorage.setItem("theme", "true");
        }
    }

    return (
        <>
            <button onClick={() => setShowHeader((h) => !h)} className='fixed top-4 left-4 rounded-full shadow-md border p-1 z-[100]'>
                <Menu className='p-1 text-black dark:text-white' />
            </button>
            <header className={`z-50 bg-white dark:bg-black fixed top-4 left-1/2 flex  transform transition-all duration-200 rounded-full p-4 justify-between items-center w-1/2 md:w-3/4  mx-auto shadow-md ${showHeader ? 'opacity-100 -translate-x-1/2' : 'opacity-0 -translate-x-full'}`}>
                <h2 className='text-xl font-medium text-black dark:text-white'>Demo Site</h2>
                <div>
                    <ul className='flex gap-2 items-center'>
                        <li>
                            <button onClick={handleThemeToggle} className="border p-2 rounded-full shadow-sm">{theme == "light" ? <Sun className="text-black dark:text-white" /> : <Moon className="text-black dark:text-white" />}</button>
                        </li>
                        {datas.map((data, idx) => (<li key={idx}><Dropdown data={data} /></li>))}
                    </ul>
                </div>
            </header>
        </>
    );
}