let pressed = {}

const soundMap = {
    n: "./24.mp3",
    a: "./29.mp3",
    s: "./36.mp3",
    d: "./41.mp3",
    f: "./48.mp3",
    g: "./53.mp3",
    h: "./60.mp3",
    j: "./64.mp3",
    k: "./65.mp3",
    l: "./69.mp3",
    v: "./72.mp3",
    b: "./77.mp3",
    e: "./79.mp3",
    r: "./84.mp3",
    t: "./96.mp3"
};

function playSound(letter){
    const audio = new Audio(soundMap[letter]);
    audio.currentTime = 0;
    audio.play();
}



Object.keys(soundMap).forEach(key => {
    const el = document.querySelector(`#key-${key}`);
    if(!el) return;

    el.addEventListener('click',()=>{
        playSound(key);
    })
})

document.addEventListener('keydown',(e)=>{
    const letter = e.code.replace('Key','').toLowerCase();
    if(!soundMap[letter]) return;

    if(pressed[letter]) return;
    pressed[letter] = true;

    const keyElement = document.querySelector(`#key-${letter}`)
    if(!keyElement) return;

    keyElement.classList.add('whitekey-press');
    playSound(letter);
});

document.addEventListener('keyup',(e)=>{
    const letter = e.code.replace('Key','').toLowerCase();
    pressed[letter]=false;

    const keyElement = document.querySelector(`#key-${letter}`);
    if (!keyElement) return;
    keyElement.classList.remove('whitekey-press');
})





// var aud1 = new Audio('./24.mp3')
// var aud2 = new Audio('./29.mp3')
// var aud3 = new Audio('./36.mp3')
// var aud4 = new Audio('./41.mp3')
// var aud5 = new Audio('./48.mp3')
// var aud6 = new Audio('./53.mp3')
// var aud7 = new Audio('./60.mp3')
// var aud8 = new Audio('./64.mp3')
// var aud9 = new Audio('./65.mp3')
// var aud10 = new Audio('./69.mp3')
// var aud11 = new Audio('./72.mp3')
// var aud12 = new Audio('./77.mp3')
// var aud13 = new Audio('./79.mp3')
// var aud14 = new Audio('./84.mp3')
// var aud15 = new Audio('./96.mp3')

//clicking
// document.querySelector('#key-n').addEventListener('click',()=>{
//     aud1.currentTime = 0;
//     aud1.play();
// })
// document.querySelector('#key-a').addEventListener('click',()=>{
//     aud2.currentTime = 0;
//     aud2.play();
// })
// document.querySelector('#key-s').addEventListener('click',()=>{
//     aud3.currentTime = 0;
//     aud3.play();
// })
// document.querySelector('#key-d').addEventListener('click',()=>{
//     aud4.currentTime = 0;
//     aud4.play();
// })
// document.querySelector('#key-f').addEventListener('click',()=>{
//     aud5.currentTime = 0;
//     aud5.play();
// })
// document.querySelector('#key-g').addEventListener('click',()=>{
//     aud6.currentTime = 0;
//     aud6.play();
// })
// document.querySelector('#key-h').addEventListener('click',()=>{
//     aud7.currentTime = 0;
//     aud7.play();
// })
// document.querySelector('#key-j').addEventListener('click',()=>{
//     aud8.currentTime = 0;
//     aud8.play();
// })
// document.querySelector('#key-k').addEventListener('click',()=>{
//     aud9.currentTime = 0;
//     aud9.play();
// })
// document.querySelector('#key-l').addEventListener('click',()=>{
//     aud10.currentTime = 0;
//     aud10.play();
// })
// document.querySelector('#key-v').addEventListener('click',()=>{
//     aud11.currentTime = 0;
//     aud11.play();
// })
// document.querySelector('#key-b').addEventListener('click',()=>{
//     aud12.currentTime = 0;
//     aud12.play();
// })


// clicking
// document.querySelector('#key-e').addEventListener('click',()=>{
//     aud13.currentTime = 0;
//     aud13.play();
// })
// document.querySelector('#key-r').addEventListener('click',()=>{
//     aud14.currentTime = 0;
//     aud14.play();
// })
// document.querySelector('#key-t').addEventListener('click',()=>{
//     aud15.currentTime = 0;
//     aud15.play();
// })
// document.querySelector('#key-y').addEventListener('click',()=>{
//     aud.play();
// })
// document.querySelector('#key-u').addEventListener('click',()=>{
//     aud.play();
// })


//Key Pressing

// const keyN = document.querySelector('#key-n')
// const keyA = document.querySelector('#key-a')
// const keyS = document.querySelector('#key-s')
// const keyD = document.querySelector('#key-d')
// const keyF = document.querySelector('#key-f')
// const keyG = document.querySelector('#key-g')
// const keyH = document.querySelector('#key-h')
// const keyJ = document.querySelector('#key-j')
// const keyK = document.querySelector('#key-k')
// const keyL = document.querySelector('#key-l')
// const keyV = document.querySelector('#key-v')
// const keyB = document.querySelector('#key-b')
// const keyE = document.querySelector('#key-e')
// const keyR = document.querySelector('#key-r')
// const keyT = document.querySelector('#key-t')
// const keyY = document.querySelector('#key-y')
// const keyU = document.querySelector('#key-u')

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyN'){
//         keyN.classList.add('whitekey-press')
//         aud1.currentTime = 0;
//         aud1.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyN'){
//         keyN.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyA'){
//         keyA.classList.add('whitekey-press')
//         aud2.currentTime = 0;
//         aud2.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyA'){
//         keyA.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyS'){
//         keyS.classList.add('whitekey-press')
//         aud3.currentTime = 0;
//         aud3.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyS'){
//         keyS.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyD'){
//         keyD.classList.add('whitekey-press')
//         aud4.currentTime = 0;
//         aud4.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyD'){
//         keyD.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyF'){
//         keyF.classList.add('whitekey-press')
//         aud5.currentTime = 0;
//         aud5.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyF'){
//         keyF.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyG'){
//         keyG.classList.add('whitekey-press')
//         aud6.currentTime = 0;
//         aud6.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyG'){
//         keyG.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyH'){
//         keyH.classList.add('whitekey-press')
//         aud7.currentTime = 0;
//         aud7.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyH'){
//         keyH.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyJ'){
//         keyJ.classList.add('whitekey-press')
//         aud8.currentTime = 0;
//         aud8.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyJ'){
//         keyJ.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyK'){
//         keyK.classList.add('whitekey-press')
//         aud9.currentTime = 0;
//         aud9.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyK'){
//         keyK.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyL'){
//         keyL.classList.add('whitekey-press')
//         aud10.currentTime = 0;
//         aud10.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyL'){
//         keyL.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyV'){
//         keyV.classList.add('whitekey-press')
//         aud11.currentTime = 0;
//         aud11.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyV'){
//         keyV.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyB'){
//         keyB.classList.add('whitekey-press')
//         aud12.currentTime = 0;
//         aud12.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyB'){
//         keyB.classList.remove('whitekey-press')
//     }
// })


// //BLACK KEYS
// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyE'){
//         keyE.classList.add('whitekey-press')
//         aud13.currentTime = 0;
//         aud13.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyE'){
//         keyE.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyR'){
//         keyR.classList.add('whitekey-press')
//         aud14.currentTime = 0;
//         aud14.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyR'){
//         keyR.classList.remove('whitekey-press')
//     }
// })

// document.addEventListener('keydown',function(elem){
//     if(elem.code === 'KeyT'){
//         keyT.classList.add('whitekey-press')
//         aud15.currentTime = 0;
//         aud15.play();
//     }
// })
// document.addEventListener('keyup',function(elem){
//     if(elem.code === 'KeyT'){
//         keyT.classList.remove('whitekey-press')
//     }
// })




