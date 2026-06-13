let timer=document.getElementById("timer")
let minutes=0;
let seconds=0;
let time;
let is_time_running=false;
function startBtn(){
    if(is_time_running){
        return
    }
    is_time_running=true;
   time= setInterval(()=>{
        seconds++;
        if(seconds==60){
            minutes++
            seconds=0;
        }
        let min;
        let sec;
        if(minutes<10){
            min="0"+minutes;
        }else{
            min=minutes;
        }
        if(seconds<10){
            sec="0"+seconds;
        }else{
            sec=seconds;
        }
        timer.textContent=min+":"+sec
    },1000)
}
function resetBtn(){
    minutes=0;
    seconds=0;
    timer.textContent="00:00";
    clearInterval(time);
    is_time_running=false;
}

function stopBtn(){
    clearInterval(time);
    is_time_running=false;
}