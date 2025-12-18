import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100 p-6">
      <Card className="w-full max-w-3xl bg-stone-50 shadow-xl border-stone-200">
        <CardContent className="flex justify-center p-6">
          <ScrollArea className="h-[420px] pr-4">
            <div className="space-y-6 font-serif text-stone-800 leading-relaxed">
              <h2 className="text-xl text-rose-700">Header</h2>

              <p>Message here</p>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
