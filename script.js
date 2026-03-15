let history=[]

function add(x){

if(history.length>=200){
history.shift()
}

history.push(x)

document.getElementById("history").innerHTML=
"History: "+history.join(" | ")

}

function analyze(){

let count={
Deer:0,
Gourd:0,
Rooster:0,
Fish:0,
Crab:0,
Shrimp:0
}

history.forEach(x=>count[x]++)

let total=history.length

let stats=""

for(let s in count){

let percent=((count[s]/total)*100).toFixed(1)

stats+=s+" : "+count[s]+" ("+percent+"%)<br>"

}

let sorted=Object.entries(count).sort((a,b)=>b[1]-a[1])

let hot=sorted[0][0]
let second=sorted[1][0]
let cold=sorted[5][0]

document.getElementById("stats").innerHTML=stats

document.getElementById("signal").innerHTML=

"🔥 HOT: "+hot+
"<br>⭐ SECOND: "+second+
"<br>❄️ COLD: "+cold+
"<br><br>🎯 SIGNAL: "+hot+" / "+second

}

function reset(){

history=[]
document.getElementById("history").innerHTML=""
document.getElementById("stats").innerHTML=""
document.getElementById("signal").innerHTML=""

}