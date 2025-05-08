let s=document.getElementById("screen")
let b=document.getElementsByClassName("btn")
for(let i=0;i<b.length;i++){
    b[i].addEventListener("click",function()
    {
     s.value=s.value+b[i].innerHTML 
    })

}
function f1()
{
//    document.querySelector("#screen") .value=null
    s.value=""
}
function f2()
{
    // len=s.value.length
s.value=s.value.slice(0,-1)

}
function f3(){
    s.value=eval(s.value)
}