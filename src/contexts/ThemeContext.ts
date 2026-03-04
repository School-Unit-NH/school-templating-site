import React, { createContext } from "react";

interface ThemeContextType {
    theme: string;
    toggleTheme: React.Dispatch<React.SetStateAction<string>>;
}

export const ThemeContext = createContext<ThemeContextType>({} as ThemeContextType);