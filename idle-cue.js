let idleTimer;
let idleTarget = [];
let showCue = false;
var idleInteraction = false;

function startIdleTimer(target){
  clearTimeout(idleTimer);

  idleTarget = target;
  showCue = false;
  idleInteraction = false;

  idleTimer = setTimeout(() => {
    showCue = true;
    console.log("IDLE CUE TRIGGERED");
  }, 1500)
}

function stopIdleTimer(){
    clearTimeout(idleTimer);
    showCue = false;
}

let lastIndex = -1;

function setIdleTarget(){
    idleTarget = ["next"];

    if (index === 2){
        idleTarget = ["slider"];
    }

    if (index === 4){
        idleTarget = ["slider"];
    }

    if (index === 6){
        idleTarget = ["slider-reverse"];
    }

    if (index === 8){
        idleTarget = ["slider"];
    }

    if (index === 9){
        idleTarget = ["fps-box", "play"];
    }

    if (index === 12){
        idleTarget = ["play"];
    }
    
    if (index === 63){
        idleTarget = ["slider"];
    }

    if (index === 65){
        idleTarget = ["animate", "play"];
    }

    if (index === 67){
        idleTarget = ["play", "animate", "gallery"];
    }

    if (index === 77){
        idleTarget = ["slider-track"];
    }

    if (index === 78){
        idleTarget = ["remove"];
    }

    if (index === 79){
        idleTarget = ["gallery"];
    }

    if (index === 85){
        idleTarget = ["reset"];
    }

    if (index === 88){
        idleTarget = ["shuffle"];
    }

    if (index === 119){
        idleTarget = ["slider-center"];
    }

    if (index === 125){
        idleTarget = ["slider-center"];
    }

    if (index === 132){
        idleTarget = ["slider-center"];
    }


    startIdleTimer(idleTarget);
}
 
function updateIdleTarget(){
    if (index !== lastIndex){
        lastIndex = index;
        setIdleTarget();
    }
}

function updateIdleCue(){
    if (idleInteraction){
        console.log("idle interaction detected")
        stopIdleTimer();
        idleInteraction = false;
    }
    if (showCue){
        push();

        let pulse = map(sin(frameCount * 0.08), -1, 1, 5, 15);

        if (idleTarget.includes("next")){
            fill(240, 211, 144, pulse);
            noStroke();

            for (let i = 0; i < 20; i++){
            ellipse(1561, 795, 30 + i * 2);
            }   
        }

        if (idleTarget.includes("slider")){
            fill(240, 211, 144, pulse);
            noStroke();

            for (let i = 0; i < 18; i++){
            ellipse(750, 885, 80 + i * 2);
            }   
        }

        if (idleTarget.includes("slider-reverse")){
            fill(240, 211, 144, pulse);
            noStroke();

            for (let i = 0; i < 18; i++){
            ellipse(1150, 885, 70 + i * 2);
            }   
        }

        if (idleTarget.includes("slider-center")){
            fill(240, 211, 144, pulse);
            noStroke();

            for (let i = 0; i < 18; i++){
            ellipse(950, 885, 70 + i * 2);
            }   
        }

        if (idleTarget.includes("slider-track")){
            fill(240, 225, 173, pulse);
            noStroke();

            rectMode(CENTER);

            for (let i = 0; i < 30; i++){
            rect(950, 885, 400 + i * 2, 20 + i * 2, 100 + i * 2);
            }   
        }

        if (idleTarget.includes("fps-box")){
            fill(240, 225, 173, pulse);
            noStroke();

            rectMode(CENTER);

            for (let i = 0; i < 30; i++){
            rect(1475, 145, 150 + i * 2, 49 + i * 2, 20 + i * 2);
            }   
            
            image(fpsInput, 1400, 120, 150, 49);
        }

        if (idleTarget.includes("play")){
            fill(240, 225, 173, pulse);
            noStroke();

            for (let i = 0; i < 20; i++){
            ellipse(943, 1010, 80 + i * 2);
            }   
        }

        if (idleTarget.includes("reset")){
            fill(240, 225, 173, pulse);
            noStroke();

            for (let i = 0; i < 20; i++){
            ellipse(837, 1010, 80 + i * 2);
            }   
        }

        if (idleTarget.includes("animate")){
            fill(240, 225, 173, pulse);
            noStroke();

            rectMode(CENTER);

            for (let i = 0; i < 25; i++){
            rect(1550, 1010, 210 + i * 2, 66 + i * 2, 10 + i * 2);
            }   
        }

        if (idleTarget.includes("remove")){
            fill(240, 225, 173, pulse);
            noStroke();

            rectMode(CENTER);

            for (let i = 0; i < 20; i++){
            rect(370, 1010, 230 + i * 2, 86 + i * 2, 80 + i * 2);
            }  
        }

        if (idleTarget.includes("shuffle")){
            fill(240, 225, 173, pulse);
            noStroke();

            rectMode(CENTER);

            for (let i = 0; i < 20; i++){
            rect(605, 1010, 230 + i * 2, 86 + i * 2, 80 + i * 2);
            }   
        }

        if (idleTarget.includes("gallery")){
            fill(240, 225, 173, pulse);
            noStroke();

            rectMode(CENTER);

            for (let i = 0; i < 20; i++){
            rect(1325, 1010, 230 + i * 2, 86 + i * 2, 80 + i * 2);
            }   
        }

        pop();
    }
}