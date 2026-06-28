import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600">
                <GraduationCap className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold">MLT</p>
                <p className="text-[10px] text-muted-foreground">Learning OS</p>
              </div>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              Interactive Machine Learning platform for IIT Madras BS students.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Learn</h3>
            <ul className="space-y-2">
              {["Roadmap", "Topics", "Visualizations", "Mind Maps"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(" ", "")}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Practice</h3>
            <ul className="space-y-2">
              {["Practice", "PYQs", "Revision", "Flowcharts"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(" ", "")}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Platform</h3>
            <ul className="space-y-2">
              {["Progress", "Settings", "About", "Search"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            Built for IIT Madras BS Machine Learning Techniques
          </p>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} MLT Learning OS
          </p>
        </div>
      </div>
    </footer>
  );
}
