import "./Skills.css";

const skills=[

"HTML",

"CSS",

"JavaScript",

"React",

"Node.js",

"Express",

"MongoDB",

"MySQL",

"Python",

"Java",

"Git",

"GitHub",

"REST API",

"Postman",

"Responsive UI",

"DSA"

];

function Skills(){

return(

<section className="section" id="skills">

<div className="container">

<h2>Technical Skills</h2>

<div className="skills-grid">

{skills.map((skill,index)=>(

<div className="skill-card" key={index}>

<h3>{skill}</h3>

</div>

))}

</div>

</div>

</section>

);

}

export default Skills;