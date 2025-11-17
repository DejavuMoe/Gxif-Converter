'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { convertDecimalToDMM } from '@/lib/conversion';
import { ResultRow } from '@/components/result-row';

const coordinateSchema = z.object({
  coordinates: z
    .string()
    .min(1, { message: 'Please enter coordinates.' })
    .refine(
      (value) => {
        const parts = value.split(/[,; ]+/).map((s) => s.trim());
        if (parts.length !== 2) return false;
        const [lat, lon] = parts.map(Number);
        return (
          !isNaN(lat) &&
          !isNaN(lon) &&
          lat >= -90 &&
          lat <= 90 &&
          lon >= -180 &&
          lon <= 180
        );
      },
      {
        message:
          "Invalid format. Use 'latitude, longitude', e.g., 36.060231, 120.319859",
      }
    ),
});

export default function Home() {
  const [convertedLat, setConvertedLat] = useState<string | null>(null);
  const [convertedLon, setConvertedLon] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof coordinateSchema>>({
    resolver: zodResolver(coordinateSchema),
    defaultValues: {
      coordinates: '',
    },
  });

  const handleCopy = (text: string | null, field: 'Latitude' | 'Longitude') => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(
      () => {
        toast({
          description: `${field} copied to clipboard.`,
        });
      },
      () => {
        toast({
          variant: 'destructive',
          title: 'Failed to copy',
          description: 'Could not copy text to clipboard.',
        });
      }
    );
  };

  const onSubmit = (data: z.infer<typeof coordinateSchema>) => {
    const parts = data.coordinates.split(/[,; ]+/).map((s) => s.trim());
    const lat = parseFloat(parts[0]);
    const lon = parseFloat(parts[1]);

    setConvertedLat(convertDecimalToDMM(lat, 'lat'));
    setConvertedLon(convertDecimalToDMM(lon, 'lon'));
  };

  return (
      <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        <Card className="w-full max-w-lg shadow-xl border-t">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold tracking-tight sm:text-4xl">
              Gxif Converter
            </CardTitle>
            <CardDescription className="pt-2">
              Convert decimal coordinates to Degrees and Decimal Minutes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="coordinates"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="sr-only">Decimal Coordinates</FormLabel>                      
                      <FormControl>
                        <Input
                          placeholder="e.g., 36.060231, 120.319859"
                          {...field}
                          className="h-12 text-base text-center"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-11 text-md font-semibold" size="lg">
                  Convert
                </Button>
              </form>
            </Form>

            {convertedLat && convertedLon && (
              <div className="mt-6">
                <Separator className="mb-6" />
                <div className="space-y-4 animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
                  <ResultRow
                    label="Latitude"
                    value={convertedLat}
                    onCopy={() => handleCopy(convertedLat, 'Latitude')}
                  />
                  <ResultRow
                    label="Longitude"
                    value={convertedLon}
                    onCopy={() => handleCopy(convertedLon, 'Longitude')}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>Built for simplicity and speed. Runs entirely in your browser.</p>
        </footer>
      </main>
  );
}
