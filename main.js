//code 
const height = document.querySelector("#height");
const weight = document.querySelector("#weight");
const btnCompute = document.querySelector("button");
const result = document.querySelector(".result");
const spanCondition = document.querySelector("#condition")


// validate Inputs
const allInputs = document.querySelectorAll("input");
allInputs.forEach((input , i) =>  {
    input.addEventListener("keydown" , function(e){
        if(e.key.match(/\d/g) || e.key == "Backspace") e;
        else e.preventDefault();
    })
})
// End validate Inputs

//load page
window.addEventListener("load" , function(e){
    height.value = this.localStorage.getItem("height");
    weight.value = this.localStorage.getItem("weight");
})
// End load page

function ComputeBMI(){
    if(height.value != "" && height.value != ""){
        result.innerHTML = +weight.value / (+height.value / 100) ** 2;
        if(+result.innerHTML < 18.5){
            spanCondition.innerHTML = "Underweight";
        }
        else if(+result.innerHTML >= 18.5 && +result.innerHTML <= 24.9 ){
            spanCondition.innerHTML = "Normal weight";
        }
        else if( +result.innerHTML > 25 && +result.innerHTML <= 29.9 ){
            spanCondition.innerHTML = "Overweight";
        }
        else{
            spanCondition.innerHTML = "Obese";
        }
        window.localStorage.setItem("height" , height.value);
        window.localStorage.setItem("weight" , weight.value);
        height.value = "";
        weight.value = "";
    }
}
btnCompute.addEventListener("click" , ComputeBMI);