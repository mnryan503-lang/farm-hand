
console.log("This is your profile!")

const profileForm = document.getElementById("profile-form")
const nameInput = document.getElementById("profile-name")
const countyName = document.getElementById("profile-area")
const farmSize = document.getElementById("profile-acres")
const message = document.getElementById("profile-message")
const summary = document.getElementById("saved-summary")

function showSummary(profileInfo) {
    summary.textContent = `${profileInfo.name} | ${profileInfo.area} | ${profileInfo.acres} acres`
}


const savedProfile = localStorage.getItem("profile")

if (savedProfile) {
    const profileInfo = JSON.parse(savedProfile)
    nameInput.value = profileInfo.name
    countyName.value = profileInfo.area
    farmSize.value = profileInfo.acres
    showSummary(profileInfo)
}


profileForm.addEventListener("submit", function(saving) {
    saving.preventDefault()

    const profileInfo = {
        name: nameInput.value,
        area: countyName.value,
        acres: Number(farmSize.value)
    }

    localStorage.setItem("profile", JSON.stringify(profileInfo))
    message.textContent = "Saved!"
    showSummary(profileInfo)
})