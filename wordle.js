//word 
const words = [
  "book", "tree", "hand", "road", "fish", "milk", "door", "rain", "fire", "sand",
  "apple", "table", "chair", "bread", "water", "light", "world", "happy", "music", "house",
  "green", "black", "white", "smile", "plant", "sweet", "drink", "sleep", "train", "watch",
  "beach", "stone", "river", "cloud", "heart", "glass", "paper", "fruit", "story", "dance",
  "clean", "clear", "laugh", "dream", "sound", "quiet", "field", "grass", "voice", "earth"
];
let spell = []
let answer = ""
let repeated = false
let box = ""
let turn = 1

function randomWord(){
    answer = words[Math.floor(Math.random() * 50)]
    for (i = 0; i < answer.length; i++){
        spell.push(answer[i])
    }
    console.log(answer,spell)
}

function createBox(){
    
    for (let l = 1; l < 7; l++){
        for (let x = 1; x < spell.length + 1; x++){
            const fiveLine = l - 1
            const boxName = "box" + (x + (spell.length * fiveLine))
            const lineName = document.getElementById("line" + l)

            const box = document.createElement("input")
            box.setAttribute("type","text")
            box.setAttribute("class","textBox")
            box.setAttribute("maxlength","1")
            box.setAttribute("id",boxName)
            box.setAttribute("autocomplete","off")
            
            if(l > 1){
                box.setAttribute("readonly",'true')
                box.setAttribute("class","empty")
            }           
            lineName.appendChild(box)
        }  
    }
}

function removeBox(){
    console.log(spell.length)
    for (let l = 1; l < 7; l++){
        for (let x = 1; x < (spell.length + 1); x++){
            console.log(spell.length)
            const fiveLine = l - 1
            const boxName = document.getElementById("box" + (x + ((spell.length  * fiveLine))))
            const lineName = document.getElementById("line" + l)
            lineName.removeChild(boxName)
        }  
    }
} 

function newWord(){
    document.getElementById("submit").removeAttribute("disabled")
    if (repeated == false){
        spell = []
        answer = ""
        randomWord()
        createBox()
        repeated = true
    }

    else{
        turn = 1
        removeBox()
        spell = []
        answer = ""
        randomWord()
        createBox()
       
    }
}

function compare(){ 
    let answer = ""
    let realAnsw = ""
    if (turn < 7){
        //moves the line of checking
        let lineCheck = 1
        if (turn == 1){lineCheck = 1}
        else if (turn == 2){lineCheck = 1 + spell.length}
        else if (turn == 3){lineCheck = 1 + (spell.length * 2)}
        else if (turn == 4){lineCheck = 1 + (spell.length * 3)}
        else if (turn == 5){lineCheck = 1 + (spell.length * 4)}
        else if (turn == 6){lineCheck = 1 + (spell.length * 5)}

        //check the letter of each box
        for(let w = 0, i = lineCheck; w < (spell.length); w++ , i++){
            box = "box" + i;
            let ans = document.getElementById(box).value;

            if(ans == spell[w]){
                document.getElementById(box).className = "correct";
            }

            else if(spell.includes(ans)){
                document.getElementById(box).className = "included";
            }

            else if(ans != spell[w] && !spell.includes(ans) ){ 
                document.getElementById(box).className = "notIncluded";
            }

            answer += ans
            realAnsw += spell[w]
        } 

        //makes the next line typable
        for(let r = 1, b = lineCheck; r < (spell.length+1); r++, b++){
            console.log(lineCheck)
            box = "box" + b;
            document.getElementById(box).setAttribute("readonly",'true')
            let nextline = "box" + (b+spell.length);

            console.log(nextline)

            //check if its the last line
            if (turn < 6){
                document.getElementById(nextline).className = "textBox";
                document.getElementById(nextline).removeAttribute("readonly",'true')
            }
        }

        //win condition
        if (answer == realAnsw){
            alert("CONGRATULATIONS")
            for (i = 1; i < ((spell.length * 7 )+ 1);i ++){
                boxName = document.getElementById("box" + i)
                boxName.setAttribute("readonly",'true')
                document.getElementById("submit").setAttribute("disabled",'true')
            }
        }
        else if (turn == 6){
            if (answer != realAnsw){alert(`THE ANSWER IS ${answer}`)}
            Element
        }
        turn++        
    }
}