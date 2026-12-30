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
renderNotificationsPage()