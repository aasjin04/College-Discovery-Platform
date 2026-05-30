"use client";

import React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import {
  ChevronDown,
  MessageSquare,
  Search,
  Plus,
  ThumbsUp,
  Clock3,
  Flame,
} from "lucide-react";

import clsx from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

/* ---------------- Discussion Components ---------------- */

function DiscussionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/80 backdrop-blur-xl p-5 shadow-lg transition-all hover:border-violet-500/40 hover:shadow-violet-500/10",
        className
      )}
      {...props}
    />
  );
}

function DiscussionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Header>) {
  return (
    <AccordionPrimitive.Header
      className={cn("flex flex-col gap-4", className)}
      {...props}
    >
      {children}
    </AccordionPrimitive.Header>
  );
}

function DiscussionExpand({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Trigger
      className={cn(
        "group flex items-center gap-2 text-sm font-medium text-zinc-400 transition hover:text-white [&[data-state=open]>svg]:rotate-180",
        className
      )}
      {...props}
    >
      Show Replies

      <ChevronDown className="h-4 w-4 transition-transform duration-300" />
    </AccordionPrimitive.Trigger>
  );
}

function DiscussionReplies({
  children,
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className={cn(
        "overflow-hidden pt-5 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
        className
      )}
      {...props}
    >
      {children}
    </AccordionPrimitive.Content>
  );
}

/* ---------------- Dummy Data ---------------- */

const questions = [
  {
    id: "1",
    user: "Aastha",
    question: "Which college is best for CSE placements in Dehradun?",
    category: "Placements",
    replies: [
      "Graphic Era has one of the strongest placement records.",
      "DIT also gives decent internship opportunities.",
    ],
  },
  {
    id: "2",
    user: "Rahul",
    question: "How difficult is the UPES entrance exam?",
    category: "Admissions",
    replies: [
      "Mostly aptitude + PCM basics.",
      "Practice previous year papers before exam.",
    ],
  },
  {
    id: "3",
    user: "Sneha",
    question: "Best hostel near GEHU campus?",
    category: "Hostels",
    replies: [
      "Bell Road side has many good PG options.",
      "Always check food & security before finalizing.",
    ],
  },
];

/* ---------------- Main Page ---------------- */

export default function DiscussionPage() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
          
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-5 h-5 text-violet-400" />

              <span className="text-sm text-violet-400 font-medium">
                Student Community
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight">
              College Discussions
            </h1>

            <p className="text-zinc-400 mt-3 max-w-2xl">
              Ask questions, explore answers, discuss placements,
              hostels, admissions and college life with students.
            </p>
          </div>

          <button className="flex items-center justify-center gap-2 rounded-2xl bg-white text-black px-5 py-3 font-semibold transition hover:scale-105">
            <Plus className="w-4 h-4" />
            Ask Question
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />

          <input
            placeholder="Search discussions..."
            className="w-full rounded-3xl border border-zinc-800 bg-zinc-900 pl-14 pr-5 py-4 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-3 overflow-auto mb-8 pb-2">
          {["All", "Admissions", "Placements", "Hostels", "Campus"].map(
            (tab) => (
              <button
                key={tab}
                className="rounded-full border border-zinc-800 bg-zinc-900 px-5 py-2 text-sm whitespace-nowrap transition hover:border-violet-500 hover:bg-violet-500/10"
              >
                {tab}
              </button>
            )
          )}
        </div>

        {/* Questions */}
        <AccordionPrimitive.Root
          type="multiple"
          className="space-y-5"
        >
          {questions.map((item) => (
            <DiscussionItem key={item.id} value={item.id}>
              
              <DiscussionContent>

                {/* Top */}
                <div className="flex items-start justify-between gap-4">
                  
                  <div className="flex-1">
                    
                    <div className="flex items-center gap-2 mb-3">
                      
                      <div className="w-9 h-9 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 flex items-center justify-center text-sm font-bold">
                        {item.user.charAt(0)}
                      </div>

                      <div>
                        <p className="font-semibold text-sm">
                          {item.user}
                        </p>

                        <span className="text-xs text-zinc-500">
                          Student
                        </span>
                      </div>

                      <span className="ml-2 rounded-full bg-violet-500/10 text-violet-400 px-3 py-1 text-xs font-medium">
                        {item.category}
                      </span>
                    </div>

                    <h2 className="text-xl font-semibold leading-snug">
                      {item.question}
                    </h2>
                  </div>

                  <div className="w-11 h-11 rounded-2xl bg-zinc-800 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-zinc-400" />
                  </div>
                </div>

                {/* Bottom Info */}
                <div className="flex items-center gap-6 text-sm text-zinc-500">
                  
                  <div className="flex items-center gap-2">
                    <ThumbsUp className="w-4 h-4" />
                    12 Upvotes
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock3 className="w-4 h-4" />
                    2h ago
                  </div>
                </div>

                <DiscussionExpand />
              </DiscussionContent>

              {/* Replies */}
              <DiscussionReplies>
                <div className="space-y-4 pt-2">
                  
                  {item.replies.map((reply, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-sm text-zinc-300"
                    >
                      {reply}
                    </div>
                  ))}
                </div>
              </DiscussionReplies>
            </DiscussionItem>
          ))}
        </AccordionPrimitive.Root>
      </div>
    </div>
  );
}