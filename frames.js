// FRAMES AND SLIDER 
let frames = []; // array containing frames
let origFrames = []; // array containing chronological frames
let currentFrame = 1;
let previousFrame = -1;
let loop = 4; // how many times the animation will loop 
let slider; // controls the frames and animation 
let ui; // ui buttons 
let index = 0;
let isPlaying = false;
let display = "animation";
let angle = 0;
let lastStep = 0;
let currentPrompt;
let popup1, popup2, popup3, popup4, popup5, popup6, popup7, popup8, popup9, popup10, popup11, reflectionPopUp, finalePopUp;
let shutter;
let strobeInterval = 60;
let flashDuration = 0;
let realMouseX, realMouseY; 
let pixelScale = 1;
let disc;
let rotation = 0;
let phenakistoscopeGIF;
let thumbUIDisabled, trackUIDisabled;
let currentBGM = null;
var sliderMoved = false;

async function preload() {
  // LOAD ANIMATION FRAMES 
  for (let i = 1; i <= 12; i++) {
    let path = `assets/frames/frame${String(i).padStart(2, "0")}.png`;

    frames[i - 1] = loadImage(path);
  }

  // image assets
  trackUI = loadImage("assets/ui/slider-track.png"); // SLIDER TRACK 
  thumbUI = loadImage("assets/ui/slider-thumb.png"); // SLIDER THUMB
  thumbUIHovered = loadImage("assets/ui/slider-thumb-hovered.png"); // SLIDER THUMB hovered ver
  thumbUIDisabled = loadImage("assets/ui/slider-thumb-disabled.png"); // SLIDER DISABLED
  trackUIDisabled = loadImage("assets/ui/slider-track-disabled.png"); // TRACK DISABLED 
  fpsInput = loadImage("assets/ui/fps-input-blue.png"); // DECORATIVE FPS INPUT BOX 
  fpsInputDisabled = loadImage("assets/ui/fps-input-disabled.png"); // DECORATIVE FPS INPUT BOX disabled ver 
  phenakistoscope = loadImage("assets/fredv2.png");
  border = loadImage("assets/border.png");
  bgImage = loadImage("assets/background01.jpg");
  
  // preload audio assets
  hoverSFX = loadSound("assets/sounds/hover-sfx-v1.mp3"); 
  hoverSFXV2 = loadSound("assets/sounds/hover-sfx-v2.mp3");
  selectSFX = loadSound("assets/sounds/select-sfx.mp3");
  gallopSFX = loadSound("assets/sounds/gallop-test.mp3");
  bgm = loadSound("assets/sounds/angevin-b.mp3");
  sparkleSFX = loadSound("assets/sounds/select-sfx.mp3");
  mainBGM = loadSound("assets/sounds/angevin-b.mp3");
  ambientSFX = loadSound("assets/sounds/ambient-nature-sfx.mp3");
  popUpBGM = loadSound("assets/sounds/skye-cuilin.mp3");
  phase4BGM = loadSound("assets/sounds/enchanted-fantasy-classical-music.mp3");

  // video asset 
  phenakistoscopeGIF = await loadImage("assets/phenakistoscope.gif"); 
}

function setup() {
    pixelDensity(1);
    noSmooth();
    let canvas = createCanvas(1920, 1080);
    canvas.parent("game-container");

    function updateRealMouse(evt){
        const rect = canvas.elt.getBoundingClientRect();

        const sx = rect.width / width;
        const sy = rect.height / height;
        

        realMouseX = (evt.clientX - rect.left) / sx;
        realMouseY = (evt.clientY - rect.top) / sy;
    }
    
    canvas.elt.addEventListener("mousemove", updateRealMouse);
    canvas.elt.addEventListener("mousedown", updateRealMouse);
    canvas.elt.addEventListener("mouseup", updateRealMouse);
    
    scaleGame();
    textSize(40);
    origFrames = frames.slice(); // DISPLAYS ORIGINAL (CHRONOLOGICAL) FRAMES FOR RESET BUTTON 
    
    ui = new UIButtons();
    setIdleTarget();

    slider = new Slider();
    popup1 = new PopUp(prompt1);
    popup2 = new PopUp(prompt2);
    popup3 = new PopUp(prompt3);
    popup4 = new PopUp(prompt4);
    popup5 = new PopUp(prompt5);
    popup6 = new PopUp(prompt6);
    popup7 = new PopUp(prompt7);
    popup8 = new PopUp(prompt8);
    popup9 = new PopUp(prompt9);
    popup10 = new PopUp(prompt10);
    reflectionPopUp = new PopUp(reflection);
    finalePopUp = new PopUp(finale);
    popup11 = new PopUp(prompt11);

    storyP = createP();
    storyP.position(415, 690);
    storyP.style("width", "1100px");
    storyP.style("height", "100px");
    storyP.parent("game-container");

    storyP.style("display", "flex");
    storyP.style("align-items", "center");
    storyP.style("justify-content", "center");

    storyP.style("text-align", "center");
    storyP.style("color", "#502031");
    storyP.style("font-family", "Iosevka Charon Mono");
    storyP.style("font-size", "31px");

    backgroundMusic();
    startIdleTimer();
}

function draw() {
    clear();

    image(bgImage, 0, 0, 1920, 1080);
    
    // TYPES OF FRAMES DISPLAY 
    if (display === "animation") {
        displayAnimation();
    } else if (display === "gallery"){
        displayGallery();
    } else if (display === "phenakistoscopeA"){
        displayPhenakistoscopeA();
    } else if (display === "phenakistoscopeB"){
        displayPhenakistoscopeB();
    } else if (display === "phenakistoscopeC"){
        displayPhenakistoscopeC();
    }
  
    image(border, 212, 68, 1476, 895);

  // BEHAVIOR CHANGES DEPENDING ON PART OF STORY
    storyP.html(story[index]);

    if (currentFrame !== previousFrame){
        if (currentFrame === 2){
            gallopSFX.stop();
            gallopSFX.play();
        }
        previousFrame = currentFrame;
    }
    
    // PHASE 1 START
    if (index >= 0 && index <= 1){
        slider.isEnabled = false;
    }

    if (index >= 2){
        slider.isEnabled = true;
    }

    if (index === 0){
        ui.nextButton.isDisabled = false;
        ui.backButton.isDisabled = true;
    }

    if (index >= 1){
       ui.backButton.isDisabled = false;
    }

    if (index >= 0 && index <=58){
        ui.removeButton.isDisabled = true;
        ui.shuffleButton.isDisabled = true;
        ui.galleryButton.isDisabled = true;
        ui.animationButton.isDisabled = true;
        ui.resetButton.isDisabled = true;
        ui.playButton.isDisabled = true;
        ui.pauseButton.isDisabled = true;
        ui.phase1Button.attribute('src', 'assets/ui/phase-checked.png');
        ui.phase2Button.attribute('src', 'assets/ui/phase.png');
        ui.phase3Button.attribute('src', 'assets/ui/phase.png');
        ui.phase4Button.attribute('src', 'assets/ui/phase.png');   
        display="animation";
    }

    if (index >=0 && index <=8){
        image(fpsInputDisabled, 1400, 120, 150, 49);
        
    }

    if (index >= 0 && index <=1){
        slider.direction = "forward";
        slider.snapTo = slider.sliderMin;
        slider.weight = 0.04;
        slider.clickableTrack = false;
        ui.input.value("4");
    }

    // SLOW
    if (index === 2 && slider.isDragging){
        slider.direction = "forward";
        slider.snapTo = slider.sliderMin;
        slider.weight = 0.01;
        slider.clickableTrack = false;
        ui.input.value("1");
        if (slider.sliderX > (slider.sliderMax + slider.sliderMin) /2) {
          index = 3;
        }
    }
    
    if (index === 3){
        slider.direction = "forward";
        slider.snapTo = slider.sliderMin;
        slider.weight = 0.01;
        slider.clickableTrack = false;
        ui.input.value("1");
        ui.nextButton.isDisabled = false;
    }

    // FAST
    if (index === 4 && slider.isDragging){
        slider.direction = "forward";
        slider.snapTo = slider.sliderMin;
        slider.weight = 0.06;
        slider.clickableTrack = false;
        ui.input.value("6");
        if (slider.sliderX > 900){
          index = 5;
        }
    }  
    
    if (index === 5){
        slider.direction = "forward";
        slider.snapTo = slider.sliderMin;
        slider.weight = 0.05;
        slider.clickableTrack = false;
        ui.input.value("6");    
        ui.nextButton.isDisabled = false;
    }  

    // REVERSE
    if (index >= 6 && index <=7){
        slider.direction = "reverse";
        slider.weight = 0.03;
        slider.clickableTrack = false;
        ui.input.value("3");
    }     
    
    if (index >= 6 && index <=7 && slider.isDragging){
        slider.snapTo = slider.sliderMax;
        slider.direction = "reverse";
        slider.weight = 0.03;
        slider.clickableTrack = false;
        if (slider.sliderX <= 900){
            index = 7;
        }
    }    

    if (index === 7){
        ui.nextButton.isDisabled = false;
    }
    
    // ALL 
    if (index === 8){
        slider.direction = "null";
        slider.snapTo = null;
        slider.weight = Number(ui.input.value())/100;
        slider.clickableTrack = false;
        ui.nextButton.isDisabled = true;
        if (slider.sliderX > 900){
          index = 9;
        }       
    }

    if (index >= 9) {
        image(fpsInput, 1400, 120, 150, 49);
    }

    if (index >= 9 && index <= 10){
        slider.direction = "null";
        slider.snapTo = null;
        slider.weight = Number(ui.input.value())/100;
        slider.clickableTrack = false;
        ui.nextButton.isDisabled = false;
        ui.playButton.isDisabled = false;
        ui.pauseButton.isDisabled = false;
    }

    if (index >= 11){
        ui.playButton.isDisabled = false;
        ui.pauseButton.isDisabled = false;
        slider.weight = Number(ui.input.value())/100;
    }

    if (index === 12){
        slider.snapTo = null;
        slider.weight = 0.05;
        slider.clickableTrack = false;
        ui.input.value("5");
        if (slider.sliderX >= 1000){
            index = 13;
        }
    }    

    if (index >= 13 && index <= 50){
        slider.snapTo = null;
        slider.weight = Number(ui.input.value())/100;
        slider.clickableTrack = false;
        ui.nextButton.isDisabled = false;
    }

    if (index === 15){
        slider.weight = 0.05;
        if (slider.sliderX >= 880){
            slider.weight = 0.02;
        }

    }

    // PHASE 2 START 
    if (index >= 55 && index <= 62){
        ui.nextButton.isDisabled = false;
    }
    if (index >= 55){
        slider.weight = Number(ui.input.value())/100;
        slider.snapTo = null;
        slider.direction = "null";
        ui.phase2Button.attribute('src', 'assets/ui/phase-checked.png');
        ui.phase3Button.attribute('src', 'assets/ui/phase.png');
        ui.phase4Button.attribute('src', 'assets/ui/phase.png');
    }

    if (index >= 0 && index <= 58){
        display="animation";
    }

    if (index === 62){
        ui.galleryButton.isDisabled = true;
        display="animation";
    }

    // GALLERY DISPLAY
    if (index === 63){
        display="gallery";
    }

    if (index === 63 && slider.isDragging){
        if (slider.sliderX >= 900){
            index = 64;
        }
    }    

    if (index === 64){
        display="gallery";
        ui.nextButton.isDisabled = false;
    }    

    if (index === 65){
        ui.animationButton.isDisabled = false;
        ui.nextButton.isDisabled = !ui.animationClicked;
    }

    if (index === 66){
        ui.galleryButton.isDisabled = false;
        ui.animationButton.isDisabled = false;
        slider.snapTo = slider.sliderMin;
        slider.clickableTrack = false;
        ui.nextButton.isDisabled = false;
    }        

    // ALLOW SKIP 
    if (index === 77){
        slider.snapTo = null;
        slider.clickableTrack = true;
        if (slider.sliderX >= 900){
            ui.nextButton.isDisabled = false;
        }
    }    

    // ALLOW REMOVE 
    if (index === 78){
        ui.removeButton.isDisabled = false;
        slider.clickableTrack = true;    
        ui.nextButton.isDisabled = !ui.removeClicked; // enable next when remove button is clicked
    }

    if (index === 79){   
        ui.nextButton.isDisabled = !ui.galleryClicked; // enable next when remove button is clicked
    }

    if (index >= 80){
        ui.nextButton.isDisabled = false;
        ui.resetButton.isDisabled = false;
    }

    if (index === 85){
        ui.nextButton.isDisabled = !ui.resetClicked; // enable next when reset button is clicked
    }

    // ALLOW SHUFFLE 
    if (index >= 88){
        ui.nextButton.isDisabled = false;
        ui.removeButton.isDisabled = false;
        ui.shuffleButton.isDisabled = false;
        ui.galleryButton.isDisabled = false;
        ui.animationButton.isDisabled = false;
    }

    // PHASE 3 START
    if (index >= 105){
        ui.phase3Button.attribute('src', 'assets/ui/phase-checked.png');
        ui.phase4Button.attribute('src', 'assets/ui/phase.png');
    }

    // PHENAKISTOSCOPE DISPLAY
    if (index >= 117){
        ui.removeButton.isDisabled = true;
        ui.shuffleButton.isDisabled = true;
        ui.galleryButton.isDisabled = true;
        ui.animationButton.isDisabled = true;
        ui.pauseButton.isDisabled = true;
        ui.playButton.isDisabled = true;
        ui.resetButton.isDisabled = true;
        slider.direction="null";
        slider.snapTo = null;
        display="phenakistoscopeA";
    }

    if (index >= 117 && index <= 118){
        slider.isEnabled = false;
    }

    if (index >= 119){
        slider.isEnabled = true;
    }

    if (index === 119 || index === 125 || index === 132){
      ui.nextButton.isDisabled = true;
      if (sliderMoved){
          ui.nextButton.isDisabled = false;
      }
    }

    if (index >= 125){
        strobeEnabled = false;
        display="phenakistoscopeB";
    }

    if (index >= 132){ 
        strobeEnabled = true;
        display="phenakistoscopeC";
    }

    // PHASE 4 START
    if (index >= 146){
        display="animation";
        ui.removeButton.isDisabled = false;
        ui.shuffleButton.isDisabled = false;
        ui.galleryButton.isDisabled = false;
        ui.animationButton.isDisabled = false;
        ui.pauseButton.isDisabled = false;;
        ui.playButton.isDisabled = false;
        ui.resetButton.isDisabled = false;
        ui.phase4Button.attribute('src', 'assets/ui/phase-checked.png');
        ui.phase3Button.attribute('src', 'assets/ui/phase-checked.png');
    }

    textSize(26);
    textAlign(CENTER);
    noStroke();
    fill('#502031');
    textFont('Iosevka Charon Mono');
    text("Frame Count: " + frames.length, 460, 145);
    
    ui.update();

    slider.update();

    // PLAY AND PAUSE THE ANIMATION USING BUTTONS AND NOT SLIDER
    if (isPlaying){
        let step = 50 * slider.weight;

        if (slider.direction === "reverse"){
            slider.sliderX -= step;
            if (slider.sliderX <= slider.sliderMin){
                slider.sliderX = slider.sliderMax;
                isPlaying = false;
            }

        } else {
            slider.sliderX += step;


            if (slider.sliderX >= slider.sliderMax){
                slider.sliderX = slider.sliderMin;
                isPlaying = false;
            }
        }
    }

    updateIdleTarget();
    updateIdleCue();
    slider.render();
    }

function windowResized(){
    scaleGame();
}

// DISPLAYS FRAME BY FRAME 
function displayAnimation(){
  // MAP FRAME TO SLIDER VALUE
  currentFrame = floor(map(slider.sliderX, slider.sliderMin, slider.sliderMax, 0, frames.length * loop) % frames.length);
  image(frames[currentFrame], 500, 150, 800, 450);
}

// DISPLAYS ALL FRAMES IN ONE WINDOW 
function displayGallery(){
    let cols = 4;
    let imgW = 258;
    let imgH = 145;
    
    currentFrame = floor(map(slider.sliderX, slider.sliderMin, slider.sliderMax, 0, frames.length * loop) % frames.length);
    
    for (let i = 0; i < frames.length; i++){
        let col = i % cols;
        let row = floor(i / cols);
        let x = 400 + col * imgW;
        let y = 150 + row * imgH;

        if (i === currentFrame){
            y -= 20;
        }
      
        image(frames[i], x, y, imgW, imgH);
    }
}

function displayPhenakistoscopeA() {    
    push();
    translate(960,370);
    let spin = map(slider.sliderX, slider.sliderMin, slider.sliderMax, -4, 4);
    rotate(spin);
    imageMode(CENTER);
    image(phenakistoscope,0,0,460,460);
    pop();
}

function displayPhenakistoscopeB(){
    let disc = constrain(floor(map(slider.sliderX, slider.sliderMin, slider.sliderMax, 0, phenakistoscopeGIF.numFrames()-1)), 0, phenakistoscopeGIF.numFrames()-1);

    phenakistoscopeGIF.setFrame(disc);
    image(phenakistoscopeGIF, 712, 120, 495, 495);
}

function displayPhenakistoscopeC() {
    let angularVelocity = map(slider.sliderX, slider.sliderMin, slider.sliderMax, -0.5, 0.5);

    angle -= angularVelocity;

    if (strobeEnabled){
        let flash = millis() % strobeInterval < flashDuration;

        if(flash){
            tint(255, 100);
        } else {
            tint(255, 255);
        }
    }

    push();
    translate(960,370);
    rotate(-angle + 0.5);
    imageMode(CENTER);
    image(phenakistoscope,0,0,460,460);
    pop();

    noTint();
}

function mousePressed() {
    slider.mousePressed();
}

function mouseReleased() {
    slider.mouseReleased();
}

function phase1(){
  index = 0;
  sparkleSFX.pause();
  sparkleSFX.play();    
}

function phase2(){
  index = 55;
  sparkleSFX.pause();
  sparkleSFX.play();  
}

function phase3(){
  index = 105;  
  sparkleSFX.pause();
  sparkleSFX.play();  
}

function phase4(){
  index = 146;
  sparkleSFX.pause();
  sparkleSFX.play(); 
  
  switchBGM(phase4BGM, 0.3);
}

// PROGRESSES FORWARD IN THE STORY
function next(){
  index++;

  if (index > story.length - 1){
    index = 0;
  }

  if (index === 10){ // 10
    popup1.show();
    switchBGM(popUpBGM, 0.3);
}

  if (index >= 13 && index <= 15){
    isPlaying = true;
  }
  
  if (index === 23){ // 23
    popup2.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 26){ // 26
    popup3.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 41){ // 41
    popup4.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 55){
    sparkleSFX.pause();
    sparkleSFX.play();
  }

  if (index === 63){
    display="gallery";
  }

  if (index === 66){
    display="gallery";
  }

  if (index === 77){
    display="animation";
  }

  if (index === 86){ // 86
    popup5.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 97){ // 97
    popup6.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 105){
    sparkleSFX.pause();
    sparkleSFX.play();
  }

  if (index >= 117 && index <= 145){
    slider.sliderX = 950;
  }

  if (index === 120){ // 120
    popup7.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 126){ // 126
    popup8.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 145){ // 144
    popup9.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 146){ 
    display="animation";
    sparkleSFX.pause();
    sparkleSFX.play();
  }

  if (index === 157){ // 156
    popup10.show();
    
  }

  if (index === 159){
    reflectionPopUp.showReflection();
  }

  if (index === 168){
    finalePopUp.show();
  }

  if (index === 178){
    popup11.show();
  }

  const disableNext = [2, 4, 6, 12, 63, 65, 66, 77, 78, 80, 119, 125, 132];
  ui.nextButton.isDisabled = disableNext.includes(index);
  sliderMoved = false;

  if (index === 6 || index === 7){
    slider.sliderX = slider.sliderMax;
  }

  if (index === 11 || index === 9 || index === 8){
    slider.sliderX = slider.sliderMin;
  }
}

// PROGRESSES BACKWARD IN THE STORY
function back(){
    index--;
    
  if (index > story.length - 1){
    index = 0;
  }

  if (index === 55){
    sparkleSFX.pause();
    sparkleSFX.play();
  }

  if (index === 104){
    sparkleSFX.pause();
    sparkleSFX.play();
  }

  if (index === 63){
    display="gallery";
  }

  if (index === 66){
    display="animation";
  }

  if (index === 10){ // 10
    popup1.show();
    switchBGM(popUpBGM, 0.3);
}

  if (index >= 13 && index <= 15){
    isPlaying = true;
  }
  
  if (index === 23){ // 23
    popup2.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 26){ // 26
    popup3.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 41){ // 41
    popup4.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 66){
    display="gallery";
  }

  if (index === 77){
      display="animation";
    }

  if (index === 86){ // 86
    popup5.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 97){ // 97
    popup6.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 120){ // 120
    popup7.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 126){ // 126
    popup8.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 145){ // 144
    popup9.show();
    switchBGM(popUpBGM, 0.3);
  }

  if (index === 146){ 
    display="animation";
  }

  if (index === 157){ // 156
    popup10.show();
    
  }

  if (index === 159){
    reflectionPopUp.showReflection();
  }

  if (index >= 117 && index <= 145){
    slider.sliderX = 950;
  }

  if (index === 168){
    finalePopUp.show();
  }

  if (index === 178){
    popup11.show();
  }

  if (index === 6 || index === 7){
    slider.sliderX = slider.sliderMax;
  }

  if (index === 11 || index === 9 || index === 8){
    slider.sliderX = slider.sliderMin;
  }
}

function exitPopUp(){
    index++;
    popup1.hide();
    popup2.hide();
    popup3.hide();
    popup4.hide();
    popup5.hide();
    popup6.hide();
    popup7.hide();
    popup8.hide();
    popup9.hide();
    popup10.hide();
    reflectionPopUp.hide();
    finalePopUp.hide();
    popup11.hide();
    popUpBGM.pause();

    if (index >= 146){
        switchBGM(phase4BGM, 0.3);
    } else {
        switchBGM(mainBGM, 0.2);
    }
    
}

// SHUFFLES THE FRAMES DIFFERENTLY PER BUTTON PRESS 
function shuffleFrame(){
    for(let i = frames.length - 1; i > 0; i--){
        const random = Math.floor(Math.random() * (i + 1));
        [frames[i], frames[random]] = [frames[random], frames[i]];
        }
    }

// REMOVES FRAMES ONE BY ONE DEPENDING ON HOW MANY TIMES THE BUTTON IS PRESSED 
function removeFrame(){
    if (frames.length > 1){
        const randomFrame = Math.floor(Math.random() * frames.length);
        frames.splice(randomFrame,1);
    }
    }

// PLAYS THE ANIMATION 
function play(){
    isPlaying = true;
    }

// PAUSES THE ANIMATION 
function pause(){
    isPlaying = false;
    }

// RESETS THE ANIMATION AFTER ANY INTERACTION 
function resetFrame(){
    frames = [...origFrames];
    slider.sliderX = slider.sliderMin;
    slider.weight = 0.03;
    ui.input.value("5");
    isPlaying = false;
}

function backgroundMusic(){
    userStartAudio();

    ambientSFX.loop();
    ambientSFX.setVolume(0.5);

    switchBGM(mainBGM, 0.2);
}

function switchBGM(track, volume = 0.2) {
    if (currentBGM === track) return;
    
    if (currentBGM && currentBGM.isPlaying()) {
        currentBGM.pause();
    }

    currentBGM = track;
    currentBGM.setVolume(volume);

    if (track === popUpBGM){
        track.stop();
        track.loop();
    } else if (!track.isPlaying()){
        track.loop();
    }
}
