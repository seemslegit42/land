
"use client";

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import React from 'react';
import { submitContactForm } from '@/app/actions/contact';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().optional(),
});

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await submitContactForm(values);
    if(result.success) {
        toast({
            title: "Transmission Received.",
            description: "Your data has been assimilated. We will be in touch... if you are deemed worthy.",
        });
        form.reset();
    } else {
        toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: "There was a problem with your submission. Please try again.",
        });
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-32 border-t border-border/40">
      <div className="container max-w-2xl mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight">The Rite of Invocation™ Awaits.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Begin your journey. Join the waitlist for ΛΞVON OS™ and be among the first to experience the future of digital sovereignty.
          </p>
        </div>
        <div className="mt-12">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl><Input placeholder='"The Architect" (or your preferred title)' {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl><Input type="email" placeholder="your.investor.relations@legacy-saas.com" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Your Message (Optional)</FormLabel>
                                <FormControl><Textarea placeholder="Confess the vulnerabilities of your current software stack..." {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Begin the Invocation
                    </Button>
                </form>
            </Form>
        </div>
      </div>
    </section>
  );
}
