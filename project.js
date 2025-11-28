//const a=document.getElementById("company");
//a.innerText="KLuniversity"
//a.TextContent="kluniversity"
//a.innerHTML="<h3>KLuniversity html</h3>"
//var myrevenue=document.getElementsByClassName("revenue")[1]
//myrevenue.textContent="Budget";
//console.log(myrevenue)
//myrevenue.innerHTML="<h2>GROWTH<h2>";
//console.log(myrevenue)
//myrevenue.innerText="growth";
//const tagtest=document.getElementsByTagName("p")[0]; 
const tagtest=document.getElementsByTagName("p")
//tagtest.textContent="fds is new course please add "
for(let i=0;i<tagtest.length;i++){
    tagtest[i].textContent="fds is new course please add "
}
console.log(tagtest);