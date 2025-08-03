// alert("hello")
const arr=[
    {
        "question":"What is HTML",
        "optionA":"Hyper Text Markup Language",
        "optionB":"Hyper Transfer Language",
        "optionC":"Hyper Markup Language",
        "optionD":"none",
        "answer":"Hyper Text Markup Language",
        'point':0
    },
    {
        "question":"What is SEO",
        "optionA":"Search Engine Optimization",
        "optionB":"Search Engine Optical",
        "optionC":"Search Engine Only",
        "optionD":"A and B",
        "answer":"Search Engine Optimization",
        'point':0
    },
    {
        "question":"What is CSS",
        "optionA":"Cascading Style Sheet",
        "optionB":"Cascading Style Only",
        "optionC":"Category Style Sheet",
        "optionD":"A and B",
        "answer":"Cascading Style Sheet",
        "point":0
    }
]

let i=0;

function score(){
    let result=0
    for(let i=0; i<arr.length; i++){
        result+=arr[i].point        
    }
    alert(`Your Score is ${result}`)
}

function nxt(){
   let a= document.querySelectorAll('input[type="radio"]:checked');
    if (arr[i].answer ==a[0].value){
        arr[i].point=1;
    }
    i++;
    if(i >= arr.length){
        score()
        return;
    }
    document.getElementById('question').innerHTML=`${arr[i].question}`
    optionA.value=`${arr[i].optionA}`;
    document.querySelector("#optionA + label").innerHTML=`${arr[i].optionA}`
    optionB.value=`${arr[i].optionB}`;
    document.querySelector("#optionB + label").innerHTML=`${arr[i].optionB}`
    optionC.value=`${arr[i].optionC}`;
    document.querySelector("#optionC + label").innerHTML=`${arr[i].optionC}`
    // optionD.value=`${arr[i].option}D`;
    optionD.value = `${arr[i].optionD}`;
    document.querySelector("#optionD + label").innerHTML=`${arr[i].optionD}`
    document.querySelectorAll('input[type="radio"]').forEach((r)=>{
        r.checked=false
    })
}

function pre(){
    let a= document.querySelectorAll('input[type="radio"]:checked');
    if (arr[i].answer==a[0].value){
        arr[i].point=1;
    }else{
        arr[i].point=0
    }
    if(i<=0){
        alert('No more Previous Question')
        return;
    }
    i--
    document.getElementById('question').innerHTML=`${arr[i].question}`
    optionA.value=`${arr[i].optionA}`;
    document.querySelector("#optionA + label").innerHTML=`${arr[i].optionA}`
    optionB.value=`${arr[i].optionB}`;
    document.querySelector("#optionB + label").innerHTML=`${arr[i].optionB}`
    optionC.value=`${arr[i].optionC}`;
    document.querySelector("#optionC + label").innerHTML=`${arr[i].optionC}`
    optionD.value=`${arr[i].option}D`;
    document.querySelector("#optionD + label").innerHTML=`${arr[i].optionD}`
}