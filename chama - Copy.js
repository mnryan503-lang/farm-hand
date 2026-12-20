//console.log("I hope this works")
const contribution=document.getElementById("contribution-form")
const memberName=document.getElementById("member-name")
const amount=document.getElementById("amount")
const contributionList=document.getElementById("contribution-list")
const total=document.getElementById("total")
console.log(total)
contribution.addEventListener("submit", function(event) {
    event.preventDefault()
    const nameValue= memberName.value 
    const amountValue= amount.value 
    console.log("submitted!")
    console.log(nameValue)
    console.log(Number(amountValue))
    const newLine=document.createElement("li")
    newLine.textContent= nameValue
    contributionList.appendChild(newLine)
})