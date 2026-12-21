//console.log("I hope this works")

const contribution=document.getElementById("contribution-form")
const memberName=document.getElementById("member-name")
const amount=document.getElementById("amount")
const contributionList=document.getElementById("contribution-list")
const total=document.getElementById("total")

let contributions= []
function saveData() {
    localStorage.setItem("chamaContributions", JSON.stringify(contributions))
}
function render (){
    contributionList.innerHTML = ""
    let sum = 0

    contributions.forEach(function(item){
        const newLine = document.createElement("li")
        newLine.textContent = `${item.name}: Kes ${item.amount.toLocaleString()}`
        contributionList.appendChild(newLine)
        sum += item.amount
    })
    total.textContent = sum.toLocaleString()
}
const saved = localStorage.getItem("chamaContributions")
if (saved) {
    contributions = JSON.parse(saved)
}
render()
console.log(total)
contribution.addEventListener("submit", function(event) {
    event.preventDefault()
    const nameValue= memberName.value .trim()
    const amountValue= amount.value
    const amountNumber = Number(amountValue)
    if (nameValue==="" || isNaN(amountNumber) || amountNumber <= 0) {
        return
    } 
    contributions.push({name: nameValue, amount: amountNumber})
    saveData()
    render()
   

    contribution.reset()
    memberName.focus()
})