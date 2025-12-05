var plus = document.querySelector('#plus');
var minus = document.querySelector('#minus');
var h2 = document.querySelector('h2');
var count = 0;
plus.addEventListener('click',function(){
    count++;
h2.innerHTML = count;
})
minus.addEventListener('click',function(){
    count--;
h2.innerHTML = count;
})