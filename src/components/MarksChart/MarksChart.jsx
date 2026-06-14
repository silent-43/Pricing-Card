import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const MarksChart = ({marksPromise}) => {
    const marksDataRes = use(marksPromise);
    const marksData = marksDataRes.data;

    //data processing for the chart
    const marksChartData = marksData.map(studentData => {
        const student = {
            id : studentData.id,
            name : studentData.name,
            physics : studentData.marks.physics,
            chemistry : studentData.marks.chemistry,
            math : studentData.marks.math
        }
        const avg = (student.chemistry + student.physics + student.math) / 3 ;
        student.avg = avg;
        return student;
    })

    console.log(marksChartData)

    return (
        <div className='mt-10'>
            <BarChart width={600} height={300} data={marksChartData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                
                <Bar dataKey="chemistry" fill='green'></Bar>
                <Bar dataKey="math" fill='red'></Bar>

            </BarChart>
        </div>
    );
};

export default MarksChart;