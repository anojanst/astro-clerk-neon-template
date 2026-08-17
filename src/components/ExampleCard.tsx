import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ExampleCard() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Astro + Clerk + Neon</CardTitle>
        <CardDescription>
          shadcn/ui components render as React islands.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={() => alert("Hydrated!")}>Click me</Button>
      </CardContent>
    </Card>
  );
}
