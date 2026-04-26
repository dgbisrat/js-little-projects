const button = document.querySelector('button');
const body = document.getElementsByTagName('body');

let index = 0
function changeBg(){
    let colors = ['blue','green','white','purple','pink','red','yellow','lightblue','brown',];

    body[0].style.background = colors[index++];

    if(index > colors.length - 1) index = 0
};