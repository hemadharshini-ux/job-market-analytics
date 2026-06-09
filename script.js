/* DARK MODE */

const darkBtn =
document.getElementById("darkModeBtn");

if(darkBtn){

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

});

}

/* SKILLS CHART */

const skillsChart =
document.getElementById("skillsChart");

if(skillsChart){

new Chart(skillsChart,{

type:"bar",

data:{

labels:[
"Python",
"SQL",
"Power BI",
"Excel",
"Tableau",
"Machine Learning"
],

datasets:[{

label:"Demand %",

data:[
95,
90,
82,
75,
68,
85
],

borderWidth:1

}]

}

});

}

/* SALARY CHART */

const salaryChart =
document.getElementById("salaryChart");

if(salaryChart){

new Chart(salaryChart,{

type:"line",

data:{

labels:[
"Data Analyst",
"BI Analyst",
"Data Engineer",
"Data Scientist",
"ML Engineer"
],

datasets:[{

label:"Average Salary (LPA)",

data:[
6,
8,
10,
12,
15
],

fill:false,

tension:.4

}]

}

});

}

/* JOB SEARCH */

const searchInput =
document.getElementById("jobSearch");

if(searchInput){

searchInput.addEventListener("keyup",function(){

let value =
this.value.toLowerCase();

let rows =
document.querySelectorAll("#jobTable tr");

rows.forEach(row=>{

row.style.display =
row.innerText
.toLowerCase()
.includes(value)
? ""
: "none";

});

});

}