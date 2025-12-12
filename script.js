let btn1=document.querySelector('.btn_1')
let btn2=document.querySelector('.btn_2')
let btn3=document.querySelector('.btn_3')
let btn4=document.querySelector('.btn_4')
let header=document.querySelector('.header')

let text=document.querySelector('.content h1')

btn1.addEventListener('click',()=>{
    btn1.style.backgroundColor='#FFFFFF'
    btn2.style.backgroundColor='rgba(0,0,0,0.7)'
    btn3.style.backgroundColor='rgba(0,0,0,0.7)'
    btn4.style.backgroundColor='rgba(0,0,0,0.7)'
    text.textContent='Mercedes benz S class s600'
    header.style.backgroundImage='url(./Mers.jpg)'

})
btn2.addEventListener('click',()=>{
    btn2.style.backgroundColor='#FFFFFF'
    btn1.style.backgroundColor='rgba(0,0,0,0.7)'
    btn3.style.backgroundColor='rgba(0,0,0,0.7)'
    btn4.style.backgroundColor='rgba(0,0,0,0.7)'
    text.textContent='BMW'
    header.style.backgroundImage='url(./bmw.jpg)'

})
btn3.addEventListener('click',()=>{
    btn3.style.backgroundColor='#FFFFFF'
    btn1.style.backgroundColor='rgba(0,0,0,0.7)'
    btn2.style.backgroundColor='rgba(0,0,0,0.7)'
    btn4.style.backgroundColor='rgba(0,0,0,0.7)'
    text.textContent=' BYD'
    header.style.backgroundImage='url(./BYD.webp)'
})
btn4.addEventListener('click',()=>{
    btn4.style.backgroundColor='#FFFFFF'
    btn1.style.backgroundColor='rgba(0,0,0,0.7)'
    btn2.style.backgroundColor='rgba(0,0,0,0.7)'
    btn3.style.backgroundColor='rgba(0,0,0,0.7)'
    text.textContent=' BYD'
    header.style.backgroundImage='url(./BYsealion.webp)'
})
