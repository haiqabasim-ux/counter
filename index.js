let count = 0;
function increment(){
  count ++;
  document.getElementById('counter').innerHTML = count;

}
function  decrement(){
  count --;
  document.getElementById('counter').innerHTML = count;

}

function  Reset(){
  count=0;
  document.getElementById('counter').innerHTML = count;

}

//let heading1 = document.getElementById('heading1');
//let heading1 = document.getElementsByClassName('head1');
//let heading1 = document.getElementsByTagName("p"); 
//heading1.innerText +=" (Document Object Mode)";