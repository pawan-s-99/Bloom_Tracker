console.log(window.location.search);
const params = new URLSearchParams(window.location.search);

const nextPeriod = params.get("next");
const fertileStart = params.get("start");
const fertileEnd = params.get("end");

console.log(nextPeriod);
console.log(fertileStart);
console.log(fertileEnd);
console.log(document.getElementById("result"));


document.getElementById("result").innerHTML = `
      

        <p>
        <strong> "Heads up, Cutie ! Nature's next monthly visit is expected on <span style="color:hotpink">${nextPeriod}</span> 📅. Stay hydated, rest well and be prepared. 💖✨"</strong>
        
        
        

        
    `;


function goBack() {
    window.location.href = "index.html";
}