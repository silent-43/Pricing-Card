import React from "react";
import { Bar, BarChart, Line, LineChart, XAxis, YAxis } from "recharts";

const resultData = [
  {
    id: 1,
    name: "Rahim",
    physics: 78,
    chemistry: 85,
    math: 92,
  },
  {
    id: 2,
    name: "Karim",
    physics: 65,
    chemistry: 70,
    math: 75,
  },
  {
    id: 3,
    name: "Sohan",
    physics: 88,
    chemistry: 90,
    math: 94,
  },
  {
    id: 4,
    name: "Arif",
    physics: 55,
    chemistry: 60,
    math: 68,
  },
  {
    id: 5,
    name: "Nabil",
    physics: 72,
    chemistry: 78,
    math: 80,
  },
  {
    id: 6,
    name: "Tanim",
    physics: 91,
    chemistry: 89,
    math: 95,
  },
  {
    id: 7,
    name: "Jahid",
    physics: 60,
    chemistry: 58,
    math: 66,
  },
  {
    id: 8,
    name: "Imran",
    physics: 84,
    chemistry: 86,
    math: 88,
  },
  {
    id: 9,
    name: "Rakib",
    physics: 70,
    chemistry: 73,
    math: 77,
  },
  {
    id: 10,
    name: "Hasan",
    physics: 82,
    chemistry: 79,
    math: 85,
  },
];

const ResultCharts = () => {
  return (

    <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-70 items-center">


      <div>
        <LineChart className="mt-10" width={900} height={500} data={resultData}>
          <XAxis dataKey="name"></XAxis>
          <YAxis></YAxis>
          <Line dataKey="math" stroke="green"></Line>
          <Line dataKey={"chemistry"} stroke="red"></Line>
        </LineChart>
      </div>

      <div>
        <BarChart className="mt-10" width={600} height={300} data={resultData}>
          <XAxis
            dataKey="physics"
            label={{
              position: "insideBottomRight",
              value: "XAxis",
              offset: -10,
            }}
          />
          <YAxis
            label={{
              position: "insideTopLeft",
              value: "YAxis",
              angle: -90,
              dy: 60,
            }}
          />
          <Bar dataKey="physics" fill="#8884d8"></Bar>
        </BarChart>
      </div>


    </div>

  );
};

export default ResultCharts;
