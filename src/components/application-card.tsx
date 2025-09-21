import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Application } from "@/types";

interface ApplicationCardProps {
  application: Application;
}

export default function ApplicationCard({ application }: ApplicationCardProps) {
  const IconComponent = application.icon;

  return (
    <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1 bg-white/80 backdrop-blur-sm border border-green-100 hover:border-primary/30">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="rounded-lg bg-accent/10 p-2 group-hover:bg-primary group-hover:text-accent-foreground transition-colors">
              <IconComponent className="h-6 w-6 text-accent group-hover:text-accent-foreground" />
            </div>
          </div>
          <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
            {application.category}
          </span>
        </div>
        <CardTitle className="text-lg font-semibold text-card-foreground transition-colors">
          {application.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <CardDescription className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {application.description}
        </CardDescription>
        <Button
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md hover:cursor-pointer hover:scale-102 transition-all duration-200"
          size="sm"
          onClick={() => window.open(application.url, "_blank")}
        >
          Open Application
        </Button>
      </CardContent>
    </Card>
  );
}
