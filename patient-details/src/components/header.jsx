import "./Header.css";

export default function Header(){

return(

<header className="header">

<div className="search">

<input 
type="text"
placeholder="Search"
/>

<span>
🔍
</span>

</div>


<div className="header-right">

<div className="user">

<img 
src="https://i.pravatar.cc/50"
alt="doctor"
/>

<div>

<h4>
Dr. Emily Williams
</h4>

<p>
General Practitioner
</p>

</div>

</div>


<button>
⚙
</button>


<button>
⋮
</button>


</div>


</header>

)

}