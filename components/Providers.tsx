"use client";

import React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Toaster } from "./ui/sonner";

const defaultTheme = createTheme();

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
      <MuiThemeProvider theme={defaultTheme}>
        <CssBaseline />
        <DndProvider backend={HTML5Backend}>
          {children}
          <Toaster />
        </DndProvider>
      </MuiThemeProvider>
    </NextThemesProvider>
  );
}
