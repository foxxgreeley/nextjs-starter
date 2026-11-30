import FormExample from "@/components/FormExample";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-neutral-950 text-white p-4">
      <main className="flex flex-col flex-1 w-full max-w-7xl">
        <Card>
          <CardHeader>
            <CardTitle>Form Example</CardTitle>
            <CardDescription>This is a TanStack Form example.</CardDescription>
          </CardHeader>
          <CardContent>
            <FormExample />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
