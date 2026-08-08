import "./VitalCard.css";


export default function VitalCard({
    icon,
    title,
    value,
    status
}){


return(

<div className="vital-card">


<div className="icon">

{icon}

</div>


<h4>
{title}
</h4>


<h2>
{value}
</h2>


<p>
{status}
</p>


</div>

)


}