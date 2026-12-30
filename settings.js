const settingsForm= document.getElementById("settings-form")
const dataSaverBox= document.getElementById("data-saver")
const clearDataBtn= document.getElementById("clear-data-btn")
const settingsMessage= document.getElementById("settings-message")

function readSettings() {
    try{
        return JSON.parse(localStorage.getItem("settings")) || {}
    } catch(error) {
        return{}
    }
}

function applySettings(settings) {
    const root= document.documentElement
    root.dataset.theme=settings.theme || "auto"
    root.dataset.datasaver= settings.dataSaver ? "on" : "off"
    if (typeof window.updateThemeIcon === "function") {
        window.updateThemeIcon()
    }
}

const current= readSettings()
document.querySelector(`input[name="theme"][value="${current.theme || "auto"}"]`).checked=true
dataSaverBox.checked=current.dataSaver === true

settingsForm.addEventListener("change",function(){
    const settings= {
        theme:document.querySelector(`input[name="theme"]:checked`).value,
        dataSaver:dataSaverBox.checked
    }
    localStorage.setItem("settings", JSON.stringify(settings))
    applySettings(settings)
    settingsMessage.textContent= "saved"
})

clearDataBtn.addEventListener("click", function(){
    const sure = confirm("Clear all data from phone. This cannot be undone.")
    if (!sure) {
        return
    }
    localStorage.removeItem("profile")
    localStorage.removeItem("chamaCOntributions")
    localStorage.removeItem("weatherCache")
    settingsMessage.textContent= "Your data was cleared!"
})
