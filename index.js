const inputBtn = document.getElementById("save-btn")
const clearBtn = document.getElementById("clr-btn")
// const inputEl = document.getElementById("input-el");
const dispList = document.getElementById("list")
let myLeads = []

document.addEventListener("DOMContentLoaded", () => {
  const savedLeads = JSON.parse(localStorage.getItem("myLeads"));

  if (savedLeads) {
    myLeads = savedLeads;
  }
  render(); 
});

inputBtn.addEventListener("click", async() => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    myLeads.push(tab.url)

    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render()
}
)

clearBtn.addEventListener("click", () => {
    myLeads = []

    localStorage.setItem("myLeads", JSON.stringify(myLeads))

    render()
})

function render (){
    dispList.innerHTML = ""
    for(let i = 0; i < myLeads.length; i++){
        let newText = myLeads[i];
    
        let newEl = document.createElement("li")
        let newlink = document.createElement("a")

        newlink.href = newText
        newlink.textContent = newText
        newEl.appendChild(newlink)

        dispList.appendChild(newEl)
}
    // inputEl.value = "" 
}