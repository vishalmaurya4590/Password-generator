const sliderInput = document.querySelector('.slider-input');
const passwordLengthValue = document.querySelector('.password-length-value');
const showPassword = document.querySelector('.input-feild');
const copyContantButton = document.querySelector('.copy-contant'); 
const generateButten = document.querySelector('.generate-button');
const number = document.querySelector('[number-check]');
const specialCharacter = document.querySelector('[special-character]');
const smallAlphabate = document.querySelector('[small-alphabate]');
const capitalAlphabate = document.querySelector('[capital-alphabhate]');
const strengthColor = document.querySelector('#strength-color');

// Character String
special_character = '!@#$%^&*()_+{}[];"<>?/.';



// Fisher-Yates Shuffle : to shuffle password string
function shuffleString(str) {
  // 1. Convert string to an array of characters
  let arr = str.split(''); 

  // 2. Loop backwards through the array to swap elements
  for (let i = arr.length - 1; i > 0; i--) {
    // Generate a random index from 0 to i
    const j = Math.floor(Math.random() * (i + 1)); 
    
    // Swap elements using array destructuring
    [arr[i], arr[j]] = [arr[j], arr[i]]; 
  }

  // 3. Join the array back into a string and return it
  return arr.join(''); 
}


// to set the strength of the password
let currentVal = sliderInput.value;
generateButten.addEventListener('click', function(){
    password = '';
    excatLength(currentVal);
});

sliderInput.addEventListener('input', (e)=>{
    currentVal=e.target.value;
    passwordLengthValue.innerText = currentVal;
    generateButten.addEventListener('click', function(){
        password = '';
        excatLength(currentVal);
    })
});


// to check exact length
function excatLength(currentVal){
    currectLen = 0;
    passwordStrength = false;

    if(includeNumberFun()){
        currectLen++;
    }

    if(specailCharacterFun()){
        currectLen++;
    }

    if(smallAlphabateFun()){
        currectLen++;
    }

    if(capitalAlphabatefun()){
        currectLen++;
    }

    if(currectLen==0){
        currentVal=0;      
    }else if(currentVal < currectLen){
        currentVal = currectLen;
    }

    if(currentVal>8 && currectLen>2){
        passwordStrength=true;
    }
    sliderInput.value = currentVal;
    passwordLengthValue.innerText = currentVal;
    generatePassword(currentVal,passwordStrength);
}


// to generate password
function generatePassword(currentVal, passwordStrength){
    while(currentVal>0){
        if(includeNumberFun()){
            random1 = Math.floor(Math.random() * 10) + 1
            password += random1;
            currentVal--;
        }

        if(specailCharacterFun()){
            random2 = Math.floor(Math.random()*special_character.length);
            password += special_character[random2];
            currentVal--;
        }

        if(smallAlphabateFun()){
            random3 = Math.floor(Math.random()*26) + 97;
            password += String.fromCharCode(random3);
            currentVal--;
        }

        if(capitalAlphabatefun()){
            random4 = Math.floor(Math.random()*26) + 65;
            password += String.fromCharCode(random4);
            currentVal--;
        }
    }

    finalPassword = shuffleString(password);


    if(passwordStrength){
        strengthColor.classList.replace("weakPassword","strongPassword");
    }else{
        strengthColor.classList.replace("strongPassword","weakPassword");
    }
    // strengthColor.classList.remove("weakPassword");
    // strengthColor.classList.add("strongPassword");

    showPassword.value = finalPassword;
} 


// number 
function includeNumberFun(){
    if(number.checked){
        return true;
    }else{
        return false;
    }
}


// specail character
function specailCharacterFun(){
    if(specialCharacter.checked){
        return true;
    }else{
        return false;
    }
}


// small alphabate
function smallAlphabateFun(){
    if(smallAlphabate.checked){
        return true;
    }else{
        return false;
    }
}


// capital alphabate
function capitalAlphabatefun(){
    if(capitalAlphabate.checked){
        return true;
    }else{
        return false;
    }
}


// copy content
copyContantButton.addEventListener('click', ()=>{
    const textToCopy = showPassword.value;

    navigator.clipboard.writeText(textToCopy)
    .then(()=>{
        alert('Text copied')
    })
    .catch(err => {
        console.log('Feild to copy :', err)
    })
});










