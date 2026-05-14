function sum() {
    let a = 2;
    let b = 3;
    return a + b;
}

function newSum() {
    let a = 5;
    return a + sum ();
    console.log(`io non apparirò`)   //non appare per via che la funzione viene interrotta da return
}

console.log(newSum());

const moltiplicazione = function(num1,num2) {    //num parametro 
    return num1 * num2;
}
console.log(moltiplicazione (3, 5))   //(3) argomenti 

//piccolo flusso di programma
const regard = function(name = 'non so chi salutare') {
     print(name);
};

const checkError = function(name) {
    if (name === 'Non so chi salutare') {
        return false;
    }
    return true;
    
}

const print = function(name) {
    if (checkError(name)) {
        document.querySelector('#saluta').textContent += name;
    } else {
        document.getElementById('saluta').textContent = name;
    }
};


const listElements = document.querySelectorAll('#firstList li');
console.log(listElements);

const colorElements = function () {
    for (let i = 0; i < listElements.length; i++) {
        listElements[i].style.color = 'red';
    }
};

colorElements();

regard('pippo')


//CLOSURE

function creaContatore() {
    let count = 0;
    return function() {
        count++;
        return count;
    }
} 
const contatore = creaContatore();

console.log(contatore());
const count = document.querySelector('#count');
for (let i = 0 ; i < 5;i++) {
    count.innerHTML += `<li>${contatore()}</li>`;
}


let myName = 'Dario Del Giudice';
console.log(myName.includes('Del'));
console.log(myName.includes('Pippo'));
console.log(myName.slice(6));
console.log(myName.slice(-8,-1));

const myNameArray = myName.split(' ');
console.log(myNameArray);

let myNameJoined = myNameArray.join().replaceAll(',', ' ')
console.log(myNameJoined);


const today = new Date();
console.log(today);
console.log(today.getDate(), today.getMonth(), today.getFullYear());

const myBirthDay = new Date(1967, 9, 20);
console.log(myBirthDay);


//math
let myAbs = Math.abs(12)
console.log(myAbs)

let myMaxNumber = Math.max


//numero casuale 
let myCasualNumber = Math.floor(Math.random() * 10) + 1; // Si aggiunge un valore numerico per far iniziare    

