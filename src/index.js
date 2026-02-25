import { Observable, fromEvent } from "rxjs";

const letterRow = document.getElementsByClassName('letter-row')
const onKeyDown$ = fromEvent(document , 'keydown')
let letterIndex = 0;
let letterRowIndex = 0;

const insertLetter = {
    next:(event) => { 
        const pressKey = event.key.toUpperCase();
        if(pressKey.length === 1 && pressKey.match(/[a-z]/i)){
            let letterBox = letterRow[letterRowIndex].children[letterIndex];
            letterBox.textContent = pressKey
            letterBox.classList.add('filled-letter')
            letterIndex++;
        }}
}

const removeLetter = {
    next:(event) => { 
        const pressKey = event.key.toUpperCase();
        if(pressKey === 'BACKSPACE' && letterIndex > 0){
            letterIndex--;
            let letterBox = letterRow[letterRowIndex].children[letterIndex];
            letterBox.textContent = ''
            letterBox.classList.remove('filled-letter')
        }
    }
}

onKeyDown$.subscribe(insertLetter)
onKeyDown$.subscribe(removeLetter)
