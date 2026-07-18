import React from "react";
import { MessageSquare, Heart, Share } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function CommunityPostCard({ author, timeAgo, content, likes, comments }: any) {
  return (
    <div className="p-4 rounded-md border bg-card text-card-foreground">
      <div className="flex items-center gap-3 mb-3">
        <Avatar className="h-10 w-10">
          <AvatarImage src={author.avatar} />
          <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium leading-none">{author.name}</p>
          <p className="text-xs text-muted-foreground mt-1">{timeAgo}</p>
        </div>
      </div>
      <div className="text-sm mb-4">
        {content}
      </div>
      <div className="flex items-center gap-2 pt-2 border-t">
        <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground">
          <Heart className="mr-2 h-4 w-4" />
          {likes}
        </Button>
        <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground">
          <MessageSquare className="mr-2 h-4 w-4" />
          {comments}
        </Button>
        <div className="flex-1" />
        <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground">
          <Share className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>
    </div>
  );
}
