import React from "react";
import { cn } from "@/lib/utils";
import { SearchBar } from "../shared/SearchBar";
import { UserMenu } from "../shared/UserMenu";
import { NotificationMenu } from "../shared/NotificationMenu";

interface TopNavProps extends React.HTMLAttributes<HTMLElement> {}

export function TopNav({ className, ...props }: TopNavProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className
      )}
      {...props}
    >
      <div className="container flex h-14 items-center gap-4">
        {/* Mobile Sidebar Trigger could go here */}
        <div className="flex-1 md:flex-initial">
          <SearchBar />
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <NotificationMenu />
            <UserMenu />
          </nav>
        </div>
      </div>
    </header>
  );
}
