const submit = document.getElementById("submit");
const min = document.getElementById("minInput");
const max = document.getElementById("maxInput");
const rnt = document.getElementById("randomnumbertext");
let minText = 0;
let maxText = 0;
let random = 0;
let Mode = true;
let ModeBtn = document.getElementById("ModeBtn");

ModeBtn.onclick = function(){
    if(Mode===true){
        Mode = false;
        ModeBtn.textContent = "Turn 67 Mode On?";
        ModeBtn.style.backgroundColor = "red";
    }
    else if(Mode===false){
        Mode = true;
        ModeBtn.textContent = "Turn 67 Mode Off?";
        ModeBtn.style.backgroundColor = "green";
    }
}

submit.onclick = function(){
    minText = Number(min.value);
    maxText = Number(max.value);
    random = Math.floor(Math.random() * (maxText - minText + 1)) + minText;
    if((random == 6 || random == 7 || random == 67) && Mode === true){
        random = `HAHAHAHA 67 but fr u got ${random}`;
    }
    else if(Mode===true){
        random = `no 67 but u got ${random}`;
    }
    rnt.textContent = random;
}