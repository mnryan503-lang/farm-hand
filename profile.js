const profileForm = document.getElementById("profile-form")
const nameInput = document.getElementById("profile-name")
const countyName = document.getElementById("profile-area")
const farmSize = document.getElementById("profile-acres")
const message = document.getElementById("profile-message")
const summary = document.getElementById("saved-summary")

function showSummary(profileInfo) {
    if (!summary) return
    const county = formatCounty(profileInfo.area)
    summary.textContent = `${profileInfo.name} | ${county} | ${profileInfo.acres} acres`
}

if (profileForm) {
    const savedProfile = getSavedProfile()

    if (savedProfile) {
        nameInput.value = savedProfile.name || ""
        countyName.value = savedProfile.area || ""
        farmSize.value = savedProfile.acres || ""
        showSummary(savedProfile)
    }

    profileForm.addEventListener("submit", function(event) {
        event.preventDefault()

        const trimmedName = nameInput.value.trim()
        const areaValue = countyName.value
        const acresNumber = Number(farmSize.value)

        if (trimmedName === "" || areaValue === "" || isNaN(acresNumber) || acresNumber <= 0) {
            message.textContent = "Please enter a valid name, county, and farm size."
            return
        }

        const profileInfo = {
            name: trimmedName,
            area: areaValue,
            acres: acresNumber
        }

        localStorage.setItem("profile", JSON.stringify(profileInfo))
        message.textContent = "Saved!"
        showSummary(profileInfo)
        updateHeaderAvatar()
        updateNotifDot()
    })
}