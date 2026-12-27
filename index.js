const greetUser = document.getElementById("greeting")
const homeProfileSummary = document.getElementById("home-profile-summary")
const homeChamaSummary = document.getElementById("home-chama-summary")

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

if (homeProfileSummary) {
    if (profile && profile.name && profile.name.trim()) {
        const parts = [profile.name.trim()]
        if (profile.area) parts.push(formatCounty(profile.area))
        if (profile.acres) parts.push(`${profile.acres} acres`)
        homeProfileSummary.textContent = parts.join(" | ")
    } else {
        homeProfileSummary.textContent = "No profile saved yet."
    }
}

if (homeChamaSummary) {
    const contributions = getSavedContributions()
    const total = contributions.reduce(function(sum, item) {
        return sum + (Number(item.amount) || 0)
    }, 0)
    if (contributions.length === 0) {
        homeChamaSummary.textContent = "No contributions recorded yet."
    } else {
        const label = contributions.length === 1 ? "entry" : "entries"
        homeChamaSummary.textContent = `Total: KES ${total.toLocaleString()} (${contributions.length} ${label})`
    }
}
