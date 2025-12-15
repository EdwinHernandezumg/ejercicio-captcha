let code;

function createCaptcha(){
    document.getElementById("captcha").innerHTML=""
    let charsArray =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ@!#$%&/()=?¡*";
    let codelength = 8;
    let captcha = []

    for (let index = 0; index < codelength; index++)
    {
        let arrayindex = Math.floor(Math.random()*charsArray.length + 1)
        if (captcha.indexOf(charsArray[arrayindex]) == -1){
            captcha.push(charsArray[arrayindex])
        }
        else{
            index--;
        }
    }
    let canvas = document.createElement("canvas")
    canvas.id = "captcha"
    canvas.width = 200;
    canvas.height = 50
    let ctx = canvas.getContext("2d")
    ctx.font = "30px Arial"
    ctx.padding = "12px"
    ctx.strokeText(captcha.join(""),30,30)

    code = captcha.join("");
    document.getElementById("captcha").appendChild(canvas)
}


function validateCaptcha(){
    //e.preventDefault();
    if(document.getElementById("captchatext").value == code){
        alert("Captcha is valid")
        document.getElementById("submitbtn").ariaDisabled = false
    }
    else if((document.getElementById("captchatext").value == code)){
        document.getElementById("submitbtn").ariaDisabled = true
    }
    else {
        alert("Captcha is invalid")
        createCaptcha()
        document.getElementById("submitbtn").ariaDisabled = false
    }
}