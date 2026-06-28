"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Search, Moon, Sun, MoonStar, Menu, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onMenuToggle?: () => void;
}

export function Navbar({ onMenuToggle }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-border/50",
        "bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuToggle}>
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 shadow-sm group-hover:shadow-md transition-all">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold leading-tight">MLT</p>
              <p className="text-[10px] text-muted-foreground leading-tight">Learning OS</p>
            </div>
          </Link>
        </div>

        <div className="hidden md:flex relative max-w-md flex-1 mx-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search topics, concepts..."
            className="pl-10 h-9 bg-muted/50 border-none rounded-xl text-sm"
          />
        </div>

        <div className="flex items-center gap-2">
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setTheme(
                  theme === "light" ? "dark" : theme === "dark" ? "dim" : "light"
                )
              }
              className="rounded-xl"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : theme === "dark" ? <MoonStar className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          )}
          <Avatar className="h-8 w-8 ring-2 ring-border">
            <AvatarFallback className="text-xs bg-gradient-to-br from-violet-500 to-purple-600 text-white">
              LM
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
