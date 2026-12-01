"use client";

import * as React from "react";
import { TrendingUp, Users, GraduationCap, DollarSign } from "lucide-react";
import { Line, LineChart } from "recharts";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const monthlyResultsData = [
  { month: "January", score: 186, target: 160 },
  { month: "February", score: 305, target: 240 },
  { month: "March", score: 237, target: 210 },
  { month: "April", score: 195, target: 180 },
  { month: "May", score: 249, target: 220 },
  { month: "June", score: 264, target: 235 },
  { month: "July", score: 280, target: 250 },
  { month: "August", score: 290, target: 260 },
  { month: "September", score: 270, target: 245 },
  { month: "October", score: 285, target: 255 },
  { month: "November", score: 310, target: 270 },
  { month: "December", score: 325, target: 285 },
];

const statisticsData = [
  { month: "Jan", enrollment: 120 },
  { month: "Feb", enrollment: 185 },
  { month: "Mar", enrollment: 160 },
  { month: "Apr", enrollment: 210 },
  { month: "May", enrollment: 245 },
  { month: "Jun", enrollment: 230 },
  { month: "Jul", enrollment: 275 },
  { month: "Aug", enrollment: 295 },
  { month: "Sep", enrollment: 340 },
  { month: "Oct", enrollment: 365 },
  { month: "Nov", enrollment: 390 },
  { month: "Dec", enrollment: 420 },
];

const chartConfig = {
  score: {
    label: "Results Score",
    color: "#6366f1",
  },
  enrollment: {
    label: "Active Students",
    color: "#38bdf8",
  },
} satisfies ChartConfig;

const summaryCards = [
  {
    title: "Students",
    value: "2,000",
    description: "Last month: 1,680",
    trend: "+19.04%",
    icon: GraduationCap,
  },
  {
    title: "Teachers",
    value: "300",
    description: "Last month: 226",
    trend: "+32.65%",
    icon: Users,
  },
  {
    title: "Total Revenue",
    value: "$30,000",
    description: "Last month: $23,070",
    trend: "+30.00%",
    icon: DollarSign,
  },
];

export default function Home() {
  return (
    <div className="p-6 min-h-screen space-y-6 text-slate-100">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Dashboard Overview
        </h1>
        <p className="text-sm text-slate-400">
          School enrollment, academic results, and monthly performance
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.title}
              className="rounded-2xl border border-slate-800/90 bg-[#0d1322] text-slate-100 shadow-sm hover:border-slate-700/80 transition-colors"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-400">
                  {card.title}
                </CardTitle>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                  <Icon className="h-4 w-4" />
                </div>
              </CardHeader>

              <CardContent className="flex items-end justify-between pt-1">
                <div>
                  <p className="text-3xl font-bold tracking-tight text-white">
                    {card.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {card.description}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 border border-emerald-500/25">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>{card.trend}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Horizontal Bar Chart: Result */}
        <Card className="rounded-2xl border border-slate-800/90 bg-[#0d1322] text-slate-100 shadow-sm">
          <CardHeader className="border-b border-slate-800/70 pb-4">
            <CardTitle className="text-lg font-semibold text-white">
              Results by Month
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              January – December 2024
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-5">
            <ChartContainer config={chartConfig} className="h-[340px] w-full">
              <BarChart
                accessibilityLayer
                data={monthlyResultsData}
                layout="vertical"
                margin={{
                  top: 4,
                  right: 40,
                  left: 4,
                  bottom: 4,
                }}
              >
                <CartesianGrid
                  horizontal={false}
                  stroke="#1e293b"
                  strokeDasharray="3 3"
                />
                <YAxis
                  dataKey="month"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  hide
                />
                <XAxis dataKey="score" type="number" hide />
                <ChartTooltip
                  cursor={{ fill: "rgba(99, 102, 241, 0.08)" }}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Bar
                  dataKey="score"
                  layout="vertical"
                  fill="#6366f1"
                  radius={6}
                >
                  <LabelList
                    dataKey="month"
                    position="insideLeft"
                    offset={10}
                    style={{
                      fill: "#ffffff",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  />
                  <LabelList
                    dataKey="score"
                    position="right"
                    offset={8}
                    style={{
                      fill: "#cbd5e1",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  />
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>

          <CardFooter className="flex-col items-start gap-1.5 border-t border-slate-800/70 pt-4 text-xs text-slate-400">
            <div className="flex items-center gap-1.5 font-medium text-emerald-300">
              <TrendingUp className="h-4 w-4" />
              <span>Trending up by 5.2% this month</span>
            </div>
            <p>Showing academic result index across the full year</p>
          </CardFooter>
        </Card>

        {/* Line Chart: Statistics */}
        <Card className="rounded-2xl border border-slate-800/90 bg-[#0d1322] text-slate-100 shadow-sm">
          <CardHeader className="border-b border-slate-800/70 pb-4">
            <CardTitle className="text-lg font-semibold text-white">
              Statistics
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              January – December 2024
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-5">
            <ChartContainer config={chartConfig} className="h-[340px] w-full">
              <LineChart
                accessibilityLayer
                data={statisticsData}
                margin={{
                  top: 24,
                  right: 16,
                  left: 16,
                  bottom: 4,
                }}
              >
                <CartesianGrid
                  vertical={false}
                  stroke="#1e293b"
                  strokeDasharray="3 3"
                />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <ChartTooltip
                  cursor={{ stroke: "#334155", strokeWidth: 1 }}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Line
                  dataKey="enrollment"
                  type="monotone"
                  stroke="#38bdf8"
                  strokeWidth={2.5}
                  dot={{
                    fill: "#38bdf8",
                    r: 3.5,
                  }}
                  activeDot={{
                    r: 6,
                    fill: "#6366f1",
                    stroke: "#ffffff",
                    strokeWidth: 2,
                  }}
                >
                  <LabelList
                    dataKey="enrollment"
                    position="top"
                    offset={10}
                    style={{
                      fill: "#e2e8f0",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  />
                </Line>
              </LineChart>
            </ChartContainer>
          </CardContent>

          <CardFooter className="flex-col items-start gap-1.5 border-t border-slate-800/70 pt-4 text-xs text-slate-400">
            <div className="flex items-center gap-1.5 font-medium text-sky-300">
              <TrendingUp className="h-4 w-4" />
              <span>Steady growth across all 12 months</span>
            </div>
            <p>Showing monthly student engagement & enrollment trend</p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}