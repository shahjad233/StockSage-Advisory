// src/components/pages/services/PricingTable.tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { IndianRupee } from "lucide-react";

interface Plan {
  plan: string;
  duration: string;
  price: string;
}

interface PricingTableProps {
  title: string;
  description?: string;
  plans: Plan[];
}

export default function PricingTable({ title, description, plans }: PricingTableProps) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 w-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">Plan</TableHead>
              <TableHead className="font-semibold">Duration</TableHead>
              <TableHead className="text-right font-semibold">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {plans.map((plan, index) => (
              <TableRow key={index}>
                <TableCell>{plan.plan}</TableCell>
                <TableCell>{plan.duration}</TableCell>
                <TableCell className="text-right flex items-center justify-end">
                  <IndianRupee className="h-4 w-4 mr-1" />{plan.price.replace('₹', '')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-6 text-center">
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/contact">Choose Plan</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
