let h1 = document.querySelector("h1");
let count = 0;
let inc = document.querySelector('#inc')
let dec = document.querySelector('#dec')
let reset = document.querySelector('#reset')


inc.addEventListener('click', ()=>{
    count++;
    h1.textContent = count;
});
dec.addEventListener('click', ()=>{
    count--;
    h1.textContent = count;
})
reset.addEventListener('click', ()=>{
   count = 0;
   h1.textContent = count;
})
