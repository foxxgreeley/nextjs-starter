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
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-neutral-950 text-white p-3 md:p-6">
      <main className="flex flex-col flex-1 w-full max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Form Example</CardTitle>
              <CardDescription>
                This is a TanStack Form example.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormExample />
            </CardContent>
          </Card>
          <div className="border border-dashed border-white rounded-lg"></div>
          <div className="border border-dashed border-white rounded-lg"></div>
        </div>
      </main>
    </div>
  );
}
