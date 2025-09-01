"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateAIAgentPersona, type GenerateAIAgentPersonaOutput } from '@/ai/flows/generate-ai-agent-persona';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cpu, BrainCircuit, Wrench, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  roleOrTask: z.string().min(10, { message: 'Please describe the role or task in more detail.' }),
});

export default function AgentPersona() {
  const [persona, setPersona] = useState<GenerateAIAgentPersonaOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      roleOrTask: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setPersona(null);
    try {
      const result = await generateAIAgentPersona(values);
      setPersona(result);
    } catch (e) {
      setError('Failed to generate persona. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-agent" className="py-20 sm:py-32 border-t border-border/40">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight">The Interactive Forge</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Describe a business role or task, and our AI will generate a sample agent persona to handle it.
          </p>
        </div>

        <div className="mt-12 max-w-2xl mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="roleOrTask"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Role or Task</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'A customer support agent for a SaaS company'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Forge the Persona'}
              </Button>
            </form>
          </Form>
        </div>
        
        {error && <p className="mt-8 text-center text-destructive">{error}</p>}

        {isLoading && (
            <div className="mt-12 grid md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader className="flex-row items-center gap-4 space-y-0"><Skeleton className="h-8 w-8 rounded" /><Skeleton className="h-6 w-24 rounded" /></CardHeader>
                  <CardContent><Skeleton className="h-4 w-full rounded" /></CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex-row items-center gap-4 space-y-0"><Skeleton className="h-8 w-8 rounded" /><Skeleton className="h-6 w-24 rounded" /></CardHeader>
                  <CardContent><Skeleton className="h-4 w-full rounded" /></CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex-row items-center gap-4 space-y-0"><Skeleton className="h-8 w-8 rounded" /><Skeleton className="h-6 w-24 rounded" /></CardHeader>
                  <CardContent><Skeleton className="h-4 w-full rounded" /></CardContent>
                </Card>
            </div>
        )}

        {persona && (
          <div className="mt-12">
            <h3 className="text-center font-headline text-2xl font-bold mb-4">Genesis Record</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-accent/50 bg-transparent animate-fade-in-up">
                <CardHeader className="flex-row items-center gap-4 space-y-0">
                  <Cpu className="w-8 h-8 text-accent" />
                  <CardTitle>Model</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{persona.model}</p>
                </CardContent>
              </Card>
              <Card className="border-accent/50 bg-transparent animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <CardHeader className="flex-row items-center gap-4 space-y-0">
                  <BrainCircuit className="w-8 h-8 text-accent" />
                  <CardTitle>Memory</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{persona.memory}</p>
                </CardContent>
              </Card>
              <Card className="border-accent/50 bg-transparent animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <CardHeader className="flex-row items-center gap-4 space-y-0">
                  <Wrench className="w-8 h-8 text-accent" />
                  <CardTitle>Tools</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{persona.tools}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
