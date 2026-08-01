import "./Experience.css";

const experience=[

{

company:"VaidSys Technologies",

role:"Full Stack Developer Intern",

duration:"Present"

},

{

company:"Future Interns",

role:"Full Stack Web Development Intern",

duration:"2026"

},

{

company:"InternPe",

role:"Python Programming Intern",

duration:"Completed"

}

];

function Experience(){

return(

<section className="section" id="experience">

<div className="container">

<h2>Experience</h2>

<div className="timeline">

{experience.map((exp,index)=>(

<div className="timeline-card" key={index}>

<h3>{exp.role}</h3>

<h4>{exp.company}</h4>

<p>{exp.duration}</p>

</div>

))}

</div>

</div>

</section>

);

}

export default Experience;