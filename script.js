document.addEventListener("DOMContentLoaded", () => {

const timezoneSelect = document.getElementById("timezone")
const themeToggle = document.getElementById("themeToggle")

const alarmBtn = document.getElementById("setAlarmBtn")
const timerBtn = document.getElementById("startTimerBtn")

const stopwatchStart = document.getElementById("startStopwatch")
const stopwatchStop = document.getElementById("stopStopwatch")
const stopwatchReset = document.getElementById("resetStopwatch")

const progressCircle = document.getElementById("progressCircle")

let alarmTime = null
let timerInterval = null
let stopwatchInterval = null
let stopwatchTime = 0

/* theme toggle */

themeToggle.addEventListener("click", () => {
document.body.classList.toggle("light")
})

/* flip animation */

let previous = {}

function flip(id,value){

const el = document.getElementById(id)

if(previous[id] === value) return

el.classList.add("flip")

setTimeout(()=>{
el.textContent = value
el.classList.remove("flip")
},250)

previous[id] = value
}

/* CLOCK */

function updateClock(){

let now

if(timezoneSelect.value === "local"){
now = new Date()
}else{
now = new Date(
new Date().toLocaleString("en-US",{timeZone:timezoneSelect.value})
)
}

let h = now.getHours()
let m = now.getMinutes()
let s = now.getSeconds()

let ampm = h >= 12 ? "PM" : "AM"

h = h % 12
h = h ? h : 12

h = h.toString().padStart(2,"0")
m = m.toString().padStart(2,"0")
s = s.toString().padStart(2,"0")

flip("h1",h[0])
flip("h2",h[1])
flip("m1",m[0])
flip("m2",m[1])
flip("s1",s[0])
flip("s2",s[1])

document.getElementById("ampm").textContent = ampm

document.getElementById("date").textContent =
now.toLocaleDateString(undefined,{
weekday:"long",
year:"numeric",
month:"long",
day:"numeric"
})

checkAlarm(now)

}

setInterval(updateClock,1000)

/* ALARM */

alarmBtn.addEventListener("click", () => {

alarmTime = document.getElementById("alarmInput").value

document.getElementById("alarmStatus").textContent =
"Alarm set for " + alarmTime

})

function checkAlarm(now){

if(!alarmTime) return

let current = now.toTimeString().slice(0,5)

if(current === alarmTime){

alert("⏰ Alarm!")

alarmTime = null

}

}

/* TIMER */

timerBtn.addEventListener("click", () => {

let seconds = parseInt(document.getElementById("timerInput").value)

if(!seconds) return

let total = seconds

clearInterval(timerInterval)

timerInterval = setInterval(()=>{

seconds--

document.getElementById("timerDisplay").textContent =
seconds + " seconds"

progressCircle.style.strokeDashoffset =
408 - (408 * (seconds / total))

if(seconds <= 0){

clearInterval(timerInterval)

alert("⏳ Timer Finished")

}

},1000)

})

/* STOPWATCH */

stopwatchStart.addEventListener("click", () => {

if(stopwatchInterval) return

stopwatchInterval = setInterval(()=>{

stopwatchTime++
updateStopwatch()

},1000)

})

stopwatchStop.addEventListener("click", () => {

clearInterval(stopwatchInterval)
stopwatchInterval = null

})

stopwatchReset.addEventListener("click", () => {

stopwatchTime = 0
updateStopwatch()

})

function updateStopwatch(){

let h = Math.floor(stopwatchTime/3600)
let m = Math.floor((stopwatchTime%3600)/60)
let s = stopwatchTime % 60

h = h < 10 ? "0"+h : h
m = m < 10 ? "0"+m : m
s = s < 10 ? "0"+s : s

document.getElementById("stopwatch").textContent =
h + ":" + m + ":" + s

}

})
