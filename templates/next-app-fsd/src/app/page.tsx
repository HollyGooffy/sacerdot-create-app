import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-zinc-950 font-mono text-sm font-semibold text-white">
            &gt;_
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">
            sacerdot-create-app
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Next.js starter with FSD and Shadcn/UI
          </p>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Готово к работе</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="Введите что-нибудь..." />
            <Button className="w-full">Кнопка</Button>
          </CardContent>
        </Card>

        <p className="mt-6 text-center font-mono text-xs text-zinc-400">
          Next.js · React · TypeScript · Tailwind CSS
        </p>
      </div>
    </main>
  );
}
