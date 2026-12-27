const greetUser = document.getElementById("greeting")

const profile = getSavedProfile()

if (greetUser) {
    if (profile && profile.name && profile.name.trim()) {
        const county = formatCounty(profile.area)
        greetUser.textContent = county
            ? `Welcome back, ${profile.name.trim()} (${county})!`
            : `Welcome back, ${profile.name.trim()}!`
    } else {
        greetUser.textContent = "Welcome! Set up your profile to personalize Farm Hand."
    }
}
