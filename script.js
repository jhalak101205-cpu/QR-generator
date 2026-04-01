let inputbar = document.querySelector('input')
let qr = document.querySelector('.qr-box')
let qrbtn = document.querySelector('.btn')
let text = "";

qrbtn.addEventListener("click",()=>{
    text=inputbar.value.trim()

    if(text===""){
        alert('No url given !');
        return;
    }

    let img = document.createElement('img');
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`

    qr.innerHTML="";
    qr.appendChild(img);

})