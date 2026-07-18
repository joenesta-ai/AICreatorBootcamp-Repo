import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function MemberCard({ name, title, avatar, isFollowing }: any) {
  return (
    <div className="flex flex-col items-center p-6 rounded-md border bg-card text-center transition-shadow hover:shadow-sm">
      <Avatar className="h-16 w-16 mb-4">
        <AvatarImage src={avatar} />
        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
      </Avatar>
      <h3 className="text-sm font-medium">{name}</h3>
      <p className="text-xs text-muted-foreground mt-1 mb-4">{title}</p>
      <Button variant={isFollowing ? "outline" : "default"} className="w-full h-8 text-xs">
        {isFollowing ? "Following" : "Follow"}
      </Button>
    </div>
  );
}
