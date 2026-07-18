import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";


export function CourseCard({ title, description, progress, totalLessons, completedLessons }: any) {
  return (
    <Card className="flex flex-col hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary">Course</Badge>
          <span className="text-xs text-muted-foreground">{completedLessons}/{totalLessons} Lessons</span>
        </div>
        <CardTitle className="line-clamp-1">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1" />
      <CardFooter className="flex flex-col gap-2 pt-4 border-t">
        <div className="flex w-full justify-between text-sm">
          <span className="font-medium text-muted-foreground">Progress</span>
          <span className="font-medium">{progress}%</span>
        </div>
        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
          <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
      </CardFooter>
    </Card>
  );
}
