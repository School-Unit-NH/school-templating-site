import React, { createContext } from "react";


export interface SwitchContextItemType {
    homePage: [number, React.Dispatch<React.SetStateAction<number>>];
    [key: string]: [number, React.Dispatch<React.SetStateAction<number>>];
}
    

interface SwitchContextType {
    switchContext: SwitchContextItemType;
    currentContext: string;
    setCurrentContext: React.Dispatch<React.SetStateAction<string>>;
}

export const SwitchContext = createContext<SwitchContextType>({} as SwitchContextType);