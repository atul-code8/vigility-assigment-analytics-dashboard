import React from "react";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import api from "../../../services/api";

const BarChart = ({ data, onBarClick, selectedFeature }) => {
  const handleBarClick = async (item) => {
    onBarClick(item.featureName);
    try {
      await api.post("/track", {
        feature_name: `bar_click_${item.featureName}`,
      });
    } catch (err) {
      console.error("Failed to track bar click");
    }
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md p-4 border border-gray-100 rounded-2xl shadow-xl">
          <p className="text-xs font-bold text-gray-400 uppercase mb-1">
            {payload[0].payload.featureName.replace("_", " ")}
          </p>
          <p className="text-2xl font-black text-indigo-600">
            {payload[0].value}
          </p>
          <p className="text-[10px] text-gray-500">Total Clicks</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm h-[400px]">
      <h3 className="text-lg font-bold text-gray-900 mb-6">
        Feature Popularity
      </h3>
      <ResponsiveContainer width="100%" height="90%" className="z-0">
        <RechartsBarChart
          data={data}
          layout="vertical"
          margin={{ left: 40, right: 20 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            horizontal={false}
            stroke="#f0f0f0"
          />
          <XAxis type="number" hide />
          <YAxis
            dataKey="featureName"
            type="category"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fontWeight: 600, fill: "#64748b" }}
            width={100}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8fafc" }} />
          <Bar
            dataKey="clickCount"
            radius={[0, 8, 8, 0]}
            onClick={handleBarClick}
            className="cursor-pointer"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={
                  selectedFeature === entry.featureName ? "#4f46e5" : "#818cf8"
                }
                className="transition-all duration-300"
              />
            ))}
          </Bar>
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChart;
