import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

export function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-violet-50 px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-600 text-xl font-bold italic text-white shadow-lg shadow-violet-200">
            V
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">
              React + Vite
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              Быстрый клиентский starter
            </p>
          </div>
        </div>

        <Card className="border-violet-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Готово к работе</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              className="focus-visible:ring-violet-500"
              placeholder="Введите что-нибудь..."
            />
            <Button className="w-full bg-violet-600 text-white hover:bg-violet-500">
              Кнопка
            </Button>
          </CardContent>
        </Card>

        <p className="mt-6 text-center font-mono text-xs text-violet-400">
          React · Vite · TypeScript · Tailwind CSS
        </p>
      </div>
    </main>
  );
}
