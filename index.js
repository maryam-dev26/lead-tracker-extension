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

function addLead(url){
    if (myLeads.includes(url)) {
        console.log("Duplicate not added: " + url)
        return
    }
    myLeads.push(url)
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





