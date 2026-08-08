import "./DiagnosticList.css";


export default function DiagnosticList({
    diagnostics
}){


return(

<div className="diagnostic card">


<h2>
Diagnostic List
</h2>


<table>


<thead>

<tr>

<th>
Problem
</th>

<th>
Description
</th>

<th>
Status
</th>

</tr>

</thead>



<tbody>


{
diagnostics.map((item,index)=>(

<tr key={index}>


<td>
{item.name}
</td>


<td>
{item.description}
</td>


<td>

<span className="status">

{item.status}

</span>

</td>


</tr>


))

}


</tbody>


</table>


</div>


)

}