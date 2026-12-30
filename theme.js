{
    let saved={}
    try{
        saved=JSON.parse(localStorage.getItem("settings")) || {}
    } catch(error){
    saved={}
    }

const root= document.documentElement
root.dataset.theme=saved.theme || "auto"
root.dataset.datasaver= saved.dataSaver ? "on" : "off"
} 