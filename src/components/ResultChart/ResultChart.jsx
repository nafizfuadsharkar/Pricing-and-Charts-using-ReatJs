import React from "react";
import { Line, LineChart, XAxis, YAxis } from "recharts";

const resultData = [
  {
    id: 1,
    name: "Alice",
    physics: 78,
    chemistry: 82,
    maths: 91,
  },
  {
    id: 2,
    name: "Bob",
    physics: 85,
    chemistry: 76,
    maths: 88,
  },
  {
    id: 3,
    name: "Charlie",
    physics: 92,
    chemistry: 89,
    maths: 95,
  },
  {
    id: 4,
    name: "Diana",
    physics: 67,
    chemistry: 72,
    maths: 70,
  },
  {
    id: 5,
    name: "Ethan",
    physics: 88,
    chemistry: 84,
    maths: 90,
  },
  {
    id: 6,
    name: "Fiona",
    physics: 74,
    chemistry: 81,
    maths: 79,
  },
  {
    id: 7,
    name: "George",
    physics: 95,
    chemistry: 94,
    maths: 97,
  },
  {
    id: 8,
    name: "Hannah",
    physics: 81,
    chemistry: 77,
    maths: 85,
  },
  {
    id: 9,
    name: "Ian",
    physics: 69,
    chemistry: 73,
    maths: 75,
  },
  {
    id: 10,
    name: "Julia",
    physics: 90,
    chemistry: 87,
    maths: 93,
  },
];

const ResultChart = () => {
  return (
    <div>
      <LineChart width={500} height={500} data={resultData}>
        <XAxis dataKey={"name"}></XAxis>
        <YAxis></YAxis>
        <Line dataKey={"maths"} stroke="red"></Line>
        <Line dataKey={"chemistry"} stroke="yellow"></Line>
        <Line dataKey={"physics"}></Line>
      </LineChart>

    </div>
  );
};

export default ResultChart;
