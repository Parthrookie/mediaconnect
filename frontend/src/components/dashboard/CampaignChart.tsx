import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const chartData = [
  { month: "Jan", email: 3200, whatsapp: 1800 },
  { month: "Feb", email: 4200, whatsapp: 2400 },
  { month: "Mar", email: 3800, whatsapp: 2900 },
  { month: "Apr", email: 5100, whatsapp: 3400 },
  { month: "May", email: 4600, whatsapp: 3900 },
  { month: "Jun", email: 6200, whatsapp: 4500 },
  { month: "Jul", email: 7100, whatsapp: 5200 },
];

export default function CampaignChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Campaign Performance</CardTitle>
        <CardDescription>
          Monthly email and WhatsApp messages sent
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <defs>
                <linearGradient id="emailGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>

                <linearGradient
                  id="whatsappGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="currentColor"
                opacity={0.1}
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
              />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="email"
                name="Email"
                stroke="#2563eb"
                fill="url(#emailGradient)"
                strokeWidth={2}
              />

              <Area
                type="monotone"
                dataKey="whatsapp"
                name="WhatsApp"
                stroke="#16a34a"
                fill="url(#whatsappGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}