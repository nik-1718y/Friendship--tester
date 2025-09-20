let yourname=document.getElementById("yourname")
let friendname=document.getElementById("friendname")
let submitbutton=document.getElementById("submit-btn")
let result_div=document.getElementById("result_div")


submitbutton.addEventListener("click",()=>{
    if(yourname.value!== ""&& friendname.value!==""){
     result_div.innerHTML="";
     let friendship_score=Math.round(Math.random()*100);
     let score=document.createElement("h3");
     score.textContent=friendship_score;
     let heading=document.createElement("h3");
     heading.textContent= yourname.value + " And " + friendname.value + " FRIENDSHIP SCORE " + friendship_score;
     result_div.appendChild(heading);
     let para=document.createElement("p");
     if(friendship_score<30){
        para.textContent="Stranger";
        para.className="friend-type stranger";
     }else if(friendship_score<50){
        para.textContent="Friend";
        para.className="friend-type Friend";
     }
     else if(friendship_score<70){
        para.textContent="Good Friend";
        para.className="friend-type Good Friend";
     }
     else if(friendship_score<90){
        para.textContent="Best Friend";
        para.className="friend-type Best Friend";
     }
     result_div.appendChild(para);
     }
})
