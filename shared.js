function getSavedProfile() {
    try {
        const raw = localStorage.getItem("profile")
        if (!raw) return null
        const parsed = JSON.parse(raw)
        return parsed && typeof parsed === "object" ? parsed : null
    } catch {
        return null
    }
}

function getSavedContributions() {
    try {
        const raw = localStorage.getItem("chamaContributions")
        if (!raw) return []
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? parsed : []
    } catch {
        return []
    }
}

function formatCounty(value) {
    if (!value) return ""
    return value
        .toLowerCase()
        .replace(/\b\w/g, function(char) { return char.toUpperCase() })
}

function getInitials(name) {
    if (!name || !name.trim()) return "FH"
    const parts = name.trim().split(/\s+/)
    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase()
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function updateHeaderAvatar() {
    const avatar = document.getElementById("avatar")
    if (!avatar) return
    const profile = getSavedProfile()
    if (profile && profile.name && profile.name.trim()) {
        avatar.textContent = getInitials(profile.name)
        avatar.setAttribute("aria-label", `My profile (${profile.name.trim()})`)
        avatar.title = profile.name.trim()
    } else {
        avatar.textContent = "FH"
        avatar.setAttribute("aria-label", "My profile")
        avatar.title = "Set up your profile"
    }
}

function getAppAlerts() {
    const alerts = []
    const profile = getSavedProfile()
    const contributions = getSavedContributions()

    if (!profile || !profile.name) {
        alerts.push({
            title: "Complete your profile",
            detail: "Add your name, county, and farm size to personalize Farm Hand.",
            href: "profile.html"
        })
    }
    if (contributions.length === 0) {
        alerts.push({
            title: "Start your Chama tracker",
            detail: "Record your first member contribution to see group totals.",
            href: "chama.html"
        })
    }
    return alerts
}

function updateNotifDot() {
    const dot = document.getElementById("notif-dot")
    if (!dot) return
    const currentPage = getCurrentPageName()
    const alerts = getAppAlerts()

    if (currentPage === "notifications.html") {
        localStorage.setItem("farmHandNotifsSeen", "true")
        dot.classList.remove("show")
        return
    }

    const seen = localStorage.getItem("farmHandNotifsSeen") === "true"
    const hasUnreadAlerts = alerts.length > 0 && !seen
    const hasDueReminders = countDueReminders() > 0
    dot.classList.toggle("show", hasUnreadAlerts || hasDueReminders)
}

function getCurrentPageName() {
    const path = window.location.pathname.split("/").pop()
    return path || "index.html"
}

function highlightActiveNav() {
    const currentPage = getCurrentPageName()
    const links = document.querySelectorAll(".navigation a")
    links.forEach(function(link) {
        const href = link.getAttribute("href")
        if (href === currentPage) {
            link.setAttribute("aria-current", "page")
        } else {
            link.removeAttribute("aria-current")
        }
    })
}

function setupTopbarScroll() {
    const topbar = document.querySelector(".topbar")
    if (!topbar) return

    function onScroll() {
        topbar.classList.toggle("scrolled", window.scrollY > 8)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
}

const themeBtn= document.getElementById("theme-toggle")
const themeIcon= document.getElementById("theme-icon")

if (themeBtn && themeIcon) {
    const SVG_START= `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`
    const MOON = SVG_START + `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
    const SUN = SVG_START + `<circle cx="12" cy="12" r="5"/>
        <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
        <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`

        const phoneDark= window.matchMedia("(prefers-color-scheme: dark)")

        function isDarkNow() {
            const theme = document.documentElement.dataset.theme
            if (theme === "dark")return true
            if (theme === "light")return false
            return phoneDark.matches
        }
        function updateThemeIcon() {
            const dark= isDarkNow()
            const label = dark ? "Switch to light theme" : "Switch to dark theme"
            themeIcon.innerHTML= dark ? SUN : MOON
            themeBtn.setAttribute("aria-label", label)
            themeBtn.title = label
        }
        window.updateThemeIcon = updateThemeIcon
        themeBtn.addEventListener("click", function() {
            const next = isDarkNow() ? "light" : "dark"

            let settings = {}
            try {
                settings = JSON.parse(localStorage.getItem("settings")) || {}
            } catch(error) {
                settings= {}
            }
            settings.theme = next
            localStorage.setItem("settings", JSON.stringify(settings))
            document.documentElement.dataset.theme= next
            updateThemeIcon()

            const radio= document.querySelector(`input[name="theme"][value="${next}"]`)
            if (radio) radio.checked=true
        }
    )
    phoneDark.addEventListener("change", updateThemeIcon)
    updateThemeIcon()
}

function renderWeatherCountyNote() {
    const note = document.getElementById("weather-county-note")
    if (!note) return
    const profile = getSavedProfile()
    if (profile && profile.area) {
        note.textContent = `County selected: ${formatCounty(profile.area)}. Live weather forecasts aren't connected yet.`
    } else {
        note.textContent = "Live weather forecasts aren't connected yet. Save your county in Profile so updates can be tailored to your area."
    }
}

updateHeaderAvatar()
updateNotifDot()
highlightActiveNav()
setupTopbarScroll()
renderWeatherCountyNote()
