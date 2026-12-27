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
    if (alerts.length > 0 && !seen) {
        dot.classList.add("show")
    } else {
        dot.classList.remove("show")
    }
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

function renderNotificationsPage() {
    const list = document.getElementById("notifications-list")
    if (!list) return

    const alerts = getAppAlerts()
    list.innerHTML = ""

    if (alerts.length === 0) {
        const li = document.createElement("li")
        li.className = "muted"
        li.textContent = "You're all caught up. No new alerts right now."
        list.appendChild(li)
        return
    }

    alerts.forEach(function(alert) {
        const li = document.createElement("li")
        const title = document.createElement("strong")
        title.textContent = alert.title
        const detail = document.createElement("p")
        detail.className = "list-detail"
        detail.textContent = alert.detail
        const link = document.createElement("a")
        link.href = alert.href
        link.textContent = "Open"
        li.appendChild(title)
        li.appendChild(detail)
        li.appendChild(link)
        list.appendChild(li)
    })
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
renderNotificationsPage()
renderWeatherCountyNote()
