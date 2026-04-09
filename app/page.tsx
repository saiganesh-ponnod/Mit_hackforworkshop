import { Sidebar } from "@/components/Sidebar";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { HomeClient } from "@/components/HomeClient";

export default function HomePage() {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 lg:ml-64 p-4 md:p-8 lg:p-12 flex flex-col items-center justify-center relative">
        <div className="absolute top-8 right-8">
          <ThemeSwitcher />
        </div>

        <div className="w-full max-w-2xl space-y-12 text-center">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-black tracking-tight bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
              Quizzy AI
            </h1>
            <p className="text-lg text-muted-foreground font-medium">
              Learn any topic with fun
            </p>
          </div>

          <HomeClient />
        </div>
      </main>
    </div>
  );
}
