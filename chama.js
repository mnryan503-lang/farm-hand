const contribution = document.getElementById("contribution-form")
const memberName = document.getElementById("member-name")
const amount = document.getElementById("amount")
const contributionList = document.getElementById("contribution-list")
const total = document.getElementById("total")
const chamaMessage = document.getElementById("chama-message")

let contributions = getSavedContributions()

function saveData() {
    localStorage.setItem("chamaContributions", JSON.stringify(contributions))
}

function render() {
    contributionList.innerHTML = ""
    let sum = 0

    if (contributions.length === 0) {
        const empty = document.createElement("li")
        empty.className = "muted"
        empty.textContent = "No contributions yet. Add the first one above."
        contributionList.appendChild(empty)
        total.textContent = "0"
        return
    }

    contributions.forEach(function(item, index) {
        const numericAmount = Number(item.amount) || 0
        const newLine = document.createElement("li")
        newLine.className = "contribution-item"

        const label = document.createElement("span")
        label.textContent = `${item.name}: KES ${numericAmount.toLocaleString()}`

        const removeBtn = document.createElement("button")
        removeBtn.type = "button"
        removeBtn.className = "remove-btn"
        removeBtn.textContent = "Remove"
        removeBtn.setAttribute("aria-label", `Remove ${item.name}'s contribution`)
        removeBtn.addEventListener("click", function() {
            contributions.splice(index, 1)
            saveData()
            render()
            updateNotifDot()
            if (chamaMessage) chamaMessage.textContent = "Contribution removed."
        })

        newLine.appendChild(label)
        newLine.appendChild(removeBtn)
        contributionList.appendChild(newLine)
        sum += numericAmount
    })

    total.textContent = sum.toLocaleString()
}

render()

contribution.addEventListener("submit", function(event) {
    event.preventDefault()

    const nameValue = memberName.value.trim()
    const amountNumber = Number(amount.value)

    if (nameValue === "" || isNaN(amountNumber) || amountNumber <= 0) {
        if (chamaMessage) chamaMessage.textContent = "Enter a member name and an amount above 0."
        return
    }

    contributions.push({ name: nameValue, amount: amountNumber })
    saveData()
    render()
    updateNotifDot()

    if (chamaMessage) chamaMessage.textContent = `Added KES ${amountNumber.toLocaleString()} for ${nameValue}.`
    contribution.reset()
    memberName.focus()
})