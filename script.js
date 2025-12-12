function add(){
    let n1=Number(document.getElementById("num1").value);
     let n2=Number(document.getElementById("num2").value);
     document.getElementById("result").textContent="result: " + (n1 + n2);
}
function sub(){
    let n1=Number(document.getElementById("num1").value);
     let n2=Number(document.getElementById("num2").value);
     document.getElementById("result").textContent="result: " + (n1 - n2);
}
function mul(){
    let n1=Number(document.getElementById("num1").value);
     let n2=Number(document.getElementById("num2").value);
     document.getElementById("result").textContent="result: " + (n1 * n2);
}
function div(){
    let n1=Number(document.getElementById("num1").value);
     let n2=Number(document.getElementById("num2").value);

     if(n2===0){
      document.getElementById("result").textContent="result:  cannot divide by zero!";  
     }else{
  document.getElementById("result").textContent="result: " + (n1 / n2);

     }
}