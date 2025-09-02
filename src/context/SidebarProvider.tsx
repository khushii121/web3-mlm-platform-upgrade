// src/context/SidebarProvider.tsx
'use client';

import { createContext, useState, ReactNode, Dispatch, SetStateAction } from 'react';

// Context ka type define karte hain
interface SidebarContextType {
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
}

// Context banate hain
export const SidebarContext = createContext<SidebarContextType>({
    isOpen: false,
    setIsOpen: () => {},
});

// Provider component banate hain
export function SidebarProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <SidebarContext.Provider value={{ isOpen, setIsOpen }}>
            {children}
        </SidebarContext.Provider>
    );
}
