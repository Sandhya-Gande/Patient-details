import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);


export default function BloodPressureChart({history}) {


  const data = {

    labels: history.map(
      item => `${item.month} ${item.year}`
    ),


    datasets:[

      {
        label:"Systolic",

        data:history.map(
          item => item.blood_pressure.systolic.value
        ),

        borderColor:"#E66FD2",

        backgroundColor:"#E66FD2",

        tension:0.4,

        pointRadius:5

      },


      {
        label:"Diastolic",

        data:history.map(
          item => item.blood_pressure.diastolic.value
        ),

        borderColor:"#8C6FE6",

        backgroundColor:"#8C6FE6",

        tension:0.4,

        pointRadius:5

      }

    ]

  };


  const options={

    responsive:true,

    maintainAspectRatio:false,


    plugins:{

      legend:{

        position:"top"

      }

    },


    scales:{

      y:{

        min:60,

        max:180,

        ticks:{

          stepSize:20

        }

      }

    }

  };


  return(

    <div className="chart-box">

      <Line 
        data={data}
        options={options}
      />

    </div>

  );

}