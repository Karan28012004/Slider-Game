
// => element_name.getBoundingClientRect();

// => give the box details fo the element {top,left,right,height,width,bottom}

// window.getComutedStyle(element_name) => give details of css of the element 



let slider=document.querySelector("#slider");
let interval=null;
let score=0;
let main=document.querySelector("#main");
let h1=document.querySelector("h1");
let p=document.querySelector("p");
window.addEventListener("keydown",(e)=>{
    if(e.key=="ArrowRight" && interval==null ){
        interval =  setInterval(()=>{
            let curr=parseInt(window.getComputedStyle(slider).left);
            // console.log(curr);
            if(curr+5<750)slider.style.left=curr+5+"px";
        },1);
    }
    if(e.key=="ArrowLeft" && interval==null ){
        
        interval =  setInterval(()=>{
            let curr=parseInt(window.getComputedStyle(slider).left);
            if(curr-5>1)slider.style.left=curr-5+"px";
        },1);
    }
})
window.addEventListener("keyup",()=>{
    clearInterval(interval);
    interval=null;
})
//left is from 0 to 95;
let i=0;
let spawn=setInterval(()=>{
    let pos=Math.floor(Math.random()*(96));
    let box=document.createElement("div");
    box.style.height="5%";
    box.style.width="5%";
    box.style.background="black";
    box.style.position="absolute";
    box.style.left=`${pos}%`;
    box.style.top="8";
    box.setAttribute("id",`box${i}`);
    i++;
    // arr.push(box);
    main.appendChild(box);
    move_down(box);
    // let c=setInterval(check,100);
    check(box);
},2000);

let a=null;
function move_down(box){
    a =  setInterval(()=>{
        let curr=parseInt(window.getComputedStyle(box).top); 
        box.style.top=curr+1+"px";  
        if(curr==630)clearInterval(a);
    },1);    

}
let c=null;
function check(box){
    c=setInterval(()=>{
        let b=box.getBoundingClientRect();
        let s=slider.getBoundingClientRect();
        // console.log("hello");
        if(b.bottom >=s.top){
        if(b.left<s.right && s.left<b.left)score++;
        else if(b.right>s.left && s.right>b.right)score++;
        else if(s.left<b.left && s.right>b.right)score++;
        else{
            clearInterval(c);
            box.remove();
            console.log("hello");
            
            RESET();
        }
        h1.innerText=`Score: ${score}`;
        box.remove();
    }
    },100); 
}   

function RESET(){
    clearInterval(spawn);
    clearInterval(a);
    clearInterval(c);
    h1.innerText = "Game Over!";  // update text AFTER clearing intervals
    p.innerHTML="<b>OOPS!</b> Refresh the page to play again."
    score = 0;
}
