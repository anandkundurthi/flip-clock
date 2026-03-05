const timezoneSelect=document.getElementById("timezone")
const themeToggle=document.getElementById("themeToggle")
const circle=document.getElementById("progressCircle")

/* tick sound */

const tick=new Audio("https://assets.mixkit.co/sfx/preview/mixkit-clock-tick-1045.mp3")

/* auto theme */

if(window.matchMedia('(prefers-color-scheme: light)').matches){
document.body.classList.add("light")
}

/* manual theme */

themeToggle.onclick=()=>{
document.body.classList.toggle("light")
}

/* flip animation */

let previous={}

function flip(id,value){

const el=document.getElementById(id)

if(previous[id]===value) return

el.classList.add("flip")

setTimeout(()=>{
el.textContent=value
el.classList.remove("flip")
},300)

previous[id]=value

}

/* clock */

function updateClock(){

tick.play().catch(()=>{})

let now

if(timezoneSelect.value==="local"){
now=new Date()
}else{
now=new Date(
new Date().toLocaleString("en-US",{timeZone:timezoneSelect.value})
)
}

let h=now.getHours()
let m=now.getMinutes()
let s=now.getSeconds()

let ampm=h>=12?"PM":"AM"

h=h%12
h=h?h:12

h=h.toString().padStart(2,"0")
m=m.toString().padStart(2,"0")
s=s.toString().padStart(2,"0")

flip("h1",h[0])
flip("h2",h[1])

flip("m1",m[0])
flip("m2",m[1])

flip("s1",s[0])
flip("s2",s[1])

document.getElementById("ampm").textContent=ampm

const options={
weekday:"long",
year:"numeric",
month:"long",
day:"numeric"
}

document.getElementById("date").textContent=
now.toLocaleDateString(undefined,options)

checkAlarm(h,m)

}

setInterval(updateClock,1000)
updateClock()

/* keyboard shortcuts */

document.addEventListener("keydown",(e)=>{

if(e.key==="t") startTimer()
if(e.key==="s") startStopwatch()
if(e.key==="r") resetStopwatch()
if(e.key==="d") document.body.classList.toggle("light")

})

/* alarm */

let alarmTime=null

function setAlarm(){

alarmTime=document.getElementById("alarmInput").value

document.getElementById("alarmStatus").textContent=
"Alarm set for "+alarmTime

}

function checkAlarm(h,m){

let current=h+":"+m

if(alarmTime===current){
alert("⏰ Alarm!")
}

}

/* timer */

let timerInterval
let totalTime

function startTimer(){

let seconds=document.getElementById("timerInput").value

totalTime=seconds

timerInterval=setInterval(()=>{

seconds--

document.getElementById("timerDisplay").textContent=
seconds+" seconds"

circle.style.strokeDashoffset=
408-(408*(seconds/totalTime))

if(seconds<=0){

clearInterval(timerInterval)
alert("⏳ Timer Finished")

}

},1000)

}

/* stopwatch */

let stopwatchInterval
let stopwatchTime=0

function startStopwatch(){

stopwatchInterval=setInterval(()=>{

stopwatchTime++
updateStopwatch()

},1000)

}

function stopStopwatch(){
clearInterval(stopwatchInterval)
}

function resetStopwatch(){
stopwatchTime=0
updateStopwatch()
}

function updateStopwatch(){

let h=Math.floor(stopwatchTime/3600)
let m=Math.floor((stopwatchTime%3600)/60)
let s=stopwatchTime%60

h=h<10?"0"+h:h
m=m<10?"0"+m:m
s=s<10?"0"+s:s

document.getElementById("stopwatch").textContent=
h+":"+m+":"+s

}
