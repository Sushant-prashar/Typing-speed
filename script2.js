const ultimateString = "You are going to make a choice today that will have a direct impact on where you are five years from now. The truth is, you'll make choice like that every day of your life. The problem is that on most days, you won't know the choice you make will have such a huge impact on your life in the future. So if you want to end up in a certain place in the future, you need to be careful of the choices you make today.There was only half a worm in the apple. At first, Judy didn't quite comprehend what this meant.Why would only half a worm be living in an apple? she wondered. And then it dawned on her. Judy quickly spit out the bite she had just taken expecting to see the other half of the worm. It ended up being much worse than that.The time had come for Nancy to say goodbye. She had been dreading this moment for a good six months, and it had finally arrived despite her best efforts to forestall it. No matter how hard she tried, she couldn't keep the inevitable from happening. So the time had come for a normal person to say goodbye and move on. It was at this moment that Nancy decided not to be a normal person. After all the time and effort she had expended, she couldn't bring herself to do it. The boxed moved. That was a problem. Peter had packed the box three hours before and there was nothing inside that should make it move. The question now was whether or not Peter was going to open it up and look inside to see why it had moved. The answer to that question was obvious. Peter dropped the package into the mailbox so he would never have to see it again.Puppies are soft, cute, funny, and make a big mess. Every month or two our family fosters 6-12 week old puppies for a puppy rescue nonprofit organization. We all enjoy cuddling their furry bodies after a clean bath. Fresh puppy smell is great. The puppies play with each other and our adult dog. They look so funny when they lay on top of each other and sleep. While puppies can be great fun, they also can make big messes. 4-6 puppies can make a lot of puppy pee and poop. It's a challenge to keep the puppies and the puppy pen clean." ;

//Fetch timer value from front page
const duration = Number(sessionStorage.getItem("timer")) ;
//Based on fetched data timer value is initialized
document.querySelector("#timer-value").textContent = duration ;

// timer function 

function startTimmer(){
    let timeLeft=duration ;
    const intervalId = setInterval(() => {
        timeLeft = timeLeft-1 ;
        const timmerValue = document.querySelector("#timer-value") ;
        timmerValue.textContent = timeLeft ;
        if(timeLeft===0){
            document.querySelector("#inputContent").disabled = true ;
            clearInterval(intervalId) ;
            const inputString = captureString();
            const [wpm,accuracy] = wpmCalculator(inputString) ;
            document.querySelector("#wpm").textContent = wpm  ;
            document.querySelector("#accuracy").textContent = Math.round(accuracy * 100) / 100; 

            // Re-enabling start button after end of test 
            document.querySelector("#start").disabled = false ; 
        }
    }
        ,1000)
}

// capture string from input box 
function captureString(){
    const inputString = document.querySelector("#inputContent").value;
    return inputString 
}

// wpm calculator

function wpmCalculator(inputString){
    let correctString = 0 ;
    let accuracy = 0 ;
    for(let i = 0 ; i<Math.min(ultimateString.length,inputString.length) ; i++){
        if(ultimateString[i]===inputString[i]) correctString++ ;
    }
    if(inputString.length===0) accuracy=0 ;
    else accuracy = (correctString/inputString.length)*100 ;
    let wpm = Math.round((correctString / 5) / (duration / 60));
    return [wpm,accuracy] ;
}

document.querySelector("#start").addEventListener("click",() => {

    //Clearing all values after reenabling 
    document.querySelector("#wpm").textContent = "-" ;
    document.querySelector("#accuracy").textContent = 0 ;
    // document.querySelector("#timer-value").textContent = duration ;

    //Removing preious input box with check that this is not the first time

    if(document.querySelector("#inputContent")!== null){
        document.querySelector("#inputContent").remove()
    }
    
    //Creating button on start
    const inputBox = document.createElement("input") ;
    inputBox.style.width = "100%" ;
    inputBox.style.height = "35px" ;
    inputBox.style.fontSize = "20px" ;
    inputBox.style.color = "black" ;
    inputBox.id = "inputContent" ;   

    //Adding that element to div #input
    document.querySelector("#input").appendChild(inputBox) ;
    inputBox.focus() ;

    // diable start button for dublicate input boxes
    document.querySelector("#start").disabled = true ;

    // calling timmer funnction only when first keyword id entered
    document.querySelector("#inputContent").addEventListener("input",()=> {
        startTimmer() ;} ,
        {once : true}
    ) ;
    // document.querySelector("#inputContent").removeEventListener("keydown",()=>{}) ;
});