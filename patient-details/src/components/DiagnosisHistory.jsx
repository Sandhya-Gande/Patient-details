import BloodPressureChart from "./BloodPressureChart.jsx";
import VitalCard from "./VitalCard.jsx";
import "./DiagnosisHistory.css";

export default function DiagnosisHistory({ history }) {
  if (!history.length) {
    return <p>No diagnosis history available</p>;
  }

  const latest = history[history.length - 1];

  


return(

<div className="history">


<h2>
Diagnosis History
</h2>



<div className="chart-container">

<div className="chart-header">

<h3>
Blood Pressure
</h3>


<span>
Last 6 months <i className="bi bi-search"></i>
</span>

</div>


<BloodPressureChart 
history={history}
/>


</div>




<div className="vitals">


<VitalCard

icon="🫀"

title="Heart Rate"

value={`${latest.heart_rate.value} bpm`}

status={latest.heart_rate.levels}

/>



<VitalCard

icon="🌬"

title="Respiratory Rate"

value={`${latest.respiratory_rate.value} bpm`}

status={latest.respiratory_rate.levels}

/>



<VitalCard

icon="🌡"

title="Temperature"

value={`${latest.temperature.value}°F`}

status={latest.temperature.levels}

/>



</div>


</div>


)


}