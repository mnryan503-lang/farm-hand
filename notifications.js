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

const reminderForm = document.getElementById("reminder-form")
const reminderText = document.getElementById("reminder-text")
const reminderDate = document.getElementById("reminder-date")
const reminderList = document.getElementById("reminder-list")
const reminderEmpty = document.getElementById("reminder-empty")

let reminders = getSavedReminders()

function saveReminders() {
    localStorage.setItem("reminders", JSON.stringify(reminders))
}

function sortedReminders() {
    return reminders.slice().sort(function(a,b){
        if (a.done !== b.done) {
            return a.done ? 1: -1
        }
        return a.date.localeCompare(b.date)
    })
}
function statusLabel(item,today) {
    if (item.done) return "Done"
    const pretty = new Date(item.date + "T12:00:00").toLocaleDateString("en-KE",{
        weekday: "short", day: "numeric", month:"short"
    })
    if (item.date < today) return `Overdue: ${pretty}`
    if (item.date === today) return `Today:${pretty}`
    return pretty
}

function renderReminders(){
    reminderList.innerHTML = ""
    const today = todayString()
    const items = sortedReminders()
    reminderEmpty.hidden = items.length > 0

    items.forEach(function(item){
        const li = document.createElement("li")
        if (item.done){
            li.classList.add("done")
        }
        else if (item.date < today) {
            li.classList.add("overdue")
        }
        else if (item.date === today) {
            li.classList.add("today")
        }

        const check = document.createElement("input")
        check.type = "checkbox"
        check.className = "reminder-check"
        check.checked = item.done
        check.dataset.id = item.id
        check.setAttribute("aria-label", "Mark as done:" + item.text)

        const info = document.createElement("div")
        info.className = "reminder-main"
        const text = document.createElement("span")
        text.textContent = item.text
        const when = document.createElement("small")
        when.textContent = statusLabel(item, today)
        info.appendChild(text)
        info.appendChild(when)

        const deleteBtn = document.createElement("button")
        deleteBtn.type = "button"
        deleteBtn.className = "delete-btn"
        deleteBtn.dataset.id = item.id
        deleteBtn.textContent = "Delete"

        li.appendChild(check)
        li.appendChild(info)
        li.appendChild(deleteBtn)
        reminderList.appendChild(li)
    })
}

if (reminderForm && reminderText && reminderDate && reminderList && reminderEmpty) reminderForm.addEventListener("submit", function(event) {
    event.preventDefault()
    const text = reminderText.value.trim()
    const date = reminderDate.value
    if (text === "" || date === "") {
        return
    }

    reminders.push({ id: Date.now(), text: text, date: date, done: false })
    saveReminders()
    renderReminders()
    updateNotifDot()

    reminderForm.reset()
    reminderDate.value = todayString()
    reminderText.focus()
})


if (reminderList && reminderEmpty) reminderList.addEventListener("change", function(event) {
    if (!event.target.classList.contains("reminder-check")) {
        return
    }
    const id = Number(event.target.dataset.id)
    const item = reminders.find(function(r) { return r.id === id })
    if (!item) {
        return
    }
    item.done = event.target.checked
    saveReminders()
    renderReminders()
    updateNotifDot()
})


if (reminderList && reminderEmpty) reminderList.addEventListener("click", function(event) {
    if (!event.target.classList.contains("delete-btn")) {
        return
    }
    const id = Number(event.target.dataset.id)
    reminders = reminders.filter(function(r) { return r.id !== id })
    saveReminders()
    renderReminders()
    updateNotifDot()
})


if (reminderDate && reminderList && reminderEmpty) {
    reminderDate.value = todayString()
    renderReminders()
}
