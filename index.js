let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const errorEl = document.getElementById("error-el")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
let leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))
const tabBtn = document.getElementById("tab-btn")

if (leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

function normalizeUrl(url) {
    if(typeof url !== "string"){
         return ""
    }
       
    let value = url.trim()
    if(!value){
        return ""
    }
        

    try {
        const parsed = new URL(value)
        // If there is no hash or query, the trailing '/' at the end of the pathname can be omitted
        parsed.pathname = parsed.pathname.replace(/\/+$/, "") || "/"
        let href = parsed.href

        // remove the trailing '/' if there is no query or hash
        if (!parsed.search && !parsed.hash) {
            href = href.replace(/\/+$/, "")
        }
        return href
    } catch (e) {
        // remove the '/' if the path is a relative path or normal string
        return value.replace(/\/+$/, "")
    }
}

function addLead(url){
    const cleanUrl = normalizeUrl(url)
    if(!url) return
    if (myLeads.includes(cleanUrl)) {
        console.log("Duplicate not added: " + cleanUrl)
        return
    }
    myLeads.push(cleanUrl)
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
}

tabBtn.addEventListener("click", function() {
//chrome dot tabs, that's a so called API application programming interface.
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
        addLead(tabs[0].url)
        })   
})

function render(leads) {
let listItems = ""
for (let i = 0; i < leads.length; i++) {
    listItems +=
     `<li>
        <a target='_blank' href='${leads[i]}'>
            ${leads[i]}
        </a>
    </li>`
}
ulEl.innerHTML = listItems
}

deleteBtn.addEventListener("dblclick", function () {
    console.log("double click")
    localStorage.clear()
    myLeads = []
    render(myLeads)

})

inputBtn.addEventListener("click", function(){
    if (inputEl.value === "") {
        errorEl.textContent = "Please enter a URL."
        return
    }
    errorEl.textContent = ""
    addLead(inputEl.value)
    inputEl.value = ""

    console.log( localStorage.getItem("myLeads") )
})





