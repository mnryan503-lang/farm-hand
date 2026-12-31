function getSavedReminders() {
    try {
        const raw= localStorage.getItem("reminders")
        if (!raw) return[]
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? parsed : []
    } catch(error) {
        return[]
    }
    
}
function todayString() {
    const d = new Date()
    const month = String(d.getMonth() + 1).padStart(2, "0")
    const day = String(d.getDate()).padStart(2, "0")
    return `${d.getFullYear()}-${month}-${day}`
}

function countDueReminders() {
    const today = todayString()
    return getSavedReminders().filter(function(r){
        return !r.done && r.date <= today
       }).length
}