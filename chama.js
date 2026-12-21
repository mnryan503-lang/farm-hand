//console.log("I hope this works")

const contribution=document.getElementById("contribution-form")
const memberName=document.getElementById("member-name")
const amount=document.getElementById("amount")
const contributionList=document.getElementById("contribution-list")
const total=document.getElementById("total")

let runningTotal = 0
console.log(total)
contribution.addEventListener("submit", function(event) {
    event.preventDefault()
    const nameValue= memberName.value .trim()
    const amountValue= amount.value
    const amountNumber = Number(amountValue)
    if (!nameValue==="" || isNaN(amountNumber) || amountNumber <= 0) {
        return
    } 

    console.log("submitted!")
    console.log(nameValue)
    console.log(Number(amountValue))
    const newLine=document.createElement("li")
    newLine.textContent= `${nameValue}: Kes ${amountNumber.toLocaleString()}`
    contributionList.appendChild(newLine)

    runningTotal += amountNumber
    total.textContent = runningTotal.toLocaleString()

    contribution.reset()
    memberName.focus()
})