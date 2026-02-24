// let interviewList=[]
// let rejectedList=[]


let total=document.getElementById("total");
let interview=document.getElementById("interview-btn");
let rejected=document.getElementById("rejected-btn");

const allCard= document.getElementById('all-card')

function calculateCount(){
    total.innerText = allCard.children.length
    interview.innerText = interviewList.length
    rejected.innerText = rejectedList.length
}
calculateCount()







