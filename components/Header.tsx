"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal, BookOpen, Layers, Network, Briefcase } from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { name: "Projects", href: "/projects", icon: Layers },
    { name: "Architecture", href: "/architecture", icon: Network },
    { name: "Blog", href: "/blog", icon: BookOpen },
    { name: "Services", href: "/services", icon: Briefcase },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-3 rounded-full border border-border/40 bg-background/60 backdrop-blur-md shadow-sm">
        <Link
          href="/"
          className="flex items-center gap-2 pl-2 hover:opacity-80 transition-opacity"
        >
          <Terminal className="w-5 h-5 text-primary" />
          <span className="font-bold tracking-tight">keithsmith.dev</span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname?.startsWith(item.href) ?? false;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2
                  ${
                    isActive
                      ? "text-primary-foreground bg-primary shadow-md"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.name}</span>
              </Link>
            );
          })}
          <div className="pl-1">
            <ModeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
