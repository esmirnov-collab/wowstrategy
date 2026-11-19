"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { financialThresholds } from "@/content/finance";

const colorMap: Record<string, string> = {
  muted: "#75849A",
  teal: "#36D5C5",
  purple: "#8064FF",
  orange: "#FFB35A",
};

const data = financialThresholds.map((item) => ({
  name: item.label,
  gmv: item.gmvValue,
  color: colorMap[item.tone],
}));

export function ThresholdChart() {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 0, left: -18, bottom: 0 }} barCategoryGap="28%">
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#A8B8CD", fontSize: 11 }} interval={0} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "#75849A", fontSize: 11 }} tickFormatter={(value) => `${value}м`} />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
            contentStyle={{ background: "#15243C", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#F3F7FB" }}
            formatter={(value) => [`${value} млн ₽`, "GMV / месяц"]}
          />
          <Bar dataKey="gmv" radius={[8, 8, 2, 2]}>
            {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
