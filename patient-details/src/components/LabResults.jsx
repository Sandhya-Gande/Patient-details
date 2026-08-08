import "./LabResults.css";


export default function LabResults({
    results
}){


return(

<div className="lab card">


<h2>
Lab Results
</h2>


<ul>


{

results.map((item,index)=>(


<li key={index}>


<span>
{item}
</span>


<button>
⬇
</button>


</li>


))


}


</ul>


</div>

)


}