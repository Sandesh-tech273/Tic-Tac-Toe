let X_value=0,O_value=0;
let cell_values=[];
let i=0,k;
let O_counter=0,X_counter=0,count=0;
let O=[];
let X=[];
let win_check=[[1,4,7],[0,3,6],[2,5,8],[0,1,2],[3,4,5],[6,7,8],[0,4,8],[6,4,2]];
let result1,result2;
let gameFinished=false;
document.getElementById("refresh").style.display="none";


function clicked(cell){
    if(gameFinished!==false){
        return;
    }
        for(k=0;k<i;k++){
            if(cell===cell_values[k]){
                console.log("STOPPED.");
                return;
            }
      }
    cell_values[i]=cell;
    i++;
    

    if(O_value===0){
    document.getElementsByClassName("cells")[cell].innerText="O"; //jun box ma click garyo tyo cell ma "O" print huncha.
    color(cell,'O');
    count++;
    console.log(count);
    O_value=1;
    X_value=0;    
    O[O_counter]=cell;
    O_counter++;
    }

    else if(X_value===0){
    document.getElementsByClassName("cells")[cell].innerText="X";
    color(cell);
    X_value=1;
    O_value=0;
    X[X_counter]=cell;
    X_counter++;
    }

    console.log(O);

    result1 = win_check.some(function(combo){ //parameter ma j lekhda pani huncha. So i wrote combo
        return combo.every(function(n){       //combo=[1,4,7], combo=[0,3,6]..and so on.
            return O.includes(n);             //combo.every() check for individual element of combo such as 1,4,7.
        })                                    //O.includes checks if O array has those numbers or not i.e 1,4,7 and if it has then return true
    })                                        //for eg: if O=[1,4,9,7] then O.includes(1)=true, O.includes(4)=true, O.includes(9)=fals, but O.includes(7)=true, hence it returns true
    if(result1){
        console.log("O won the game.");
        document.getElementById("result").innerText="O won the game";
        color_result('O');
        finish();
        return;
    }
    else if(count===5){
        document.getElementById("result").innerText="Game Tied";
        finish();
    }


    result2 = win_check.some(function(combo){
        return combo.every(function(n){
            return X.includes(n);
        })
    })
    if(result2){
        console.log("X won the game.");
        document.getElementById("result").innerText="X won the game";
        color_result('X');
        finish();
        return;
    }
    
}

function finish(){
    gameFinished=true;
    document.getElementById("refresh").style.display="block";
}

function restart(){
    O=[];
    X=[];
    for(i=0;i<9;i++){
    document.getElementsByClassName("cells")[i].innerText="";
    }
    X_value=0;
    O_value=0;
    O_counter=0;
    X_counter=0;
    count=0;
    i=0;
    document.getElementById("result").innerText="";
    gameFinished=false;
}

function color(cell,char){
    if(char==='O'){
    document.getElementsByClassName("cells")[cell].style.color="red"; //jun box ma click garyo tyo cell ma "O" print huncha.
    }
    else{
    document.getElementsByClassName("cells")[cell].style.color="blue"; //jun box ma click garyo tyo cell ma "O" print huncha.
    }
}

function color_result(char){
        if(char==='O'){
        document.getElementById("result").style.color="red";
        }
        else{
        document.getElementById("result").style.color="blue";
        }
    }






//NOTE: .some() helps to find out [1,4,8]
//.every() helps to find 1,4,8 individually
//Then O.includes() helps to compare those 1,4,8 in another array such as O=[1,2,3,4,7] WHICH IS TRUE.