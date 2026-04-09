import { Skeleton } from "@/components/ui/skeleton";
import { BrainCircuit } from "lucide-react";

export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center space-y-8">
      <div className="relative">
        <div className="w-24 h-24 rounded-full border-4 border-primary/20 animate-[spin_3s_linear_infinite]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <BrainCircuit className="w-10 h-10 text-primary animate-pulse" />
        </div>
      </div>
      
      <div className="space-y-4 w-full max-w-sm">
        <h2 className="text-2xl font-bold tracking-tight">Generating your learning path...</h2>
        <p className="text-muted-foreground animate-pulse">Our AI is analyzing your notes to create the perfect quiz.</p>
        
        <div className="space-y-3 pt-8">
          <Skeleton className="h-4 w-full rounded-full" />
          <Skeleton className="h-4 w-3/4 mx-auto rounded-full" />
          <Skeleton className="h-4 w-1/2 mx-auto rounded-full" />
        </div>
      </div>
    </div>
  );
}
