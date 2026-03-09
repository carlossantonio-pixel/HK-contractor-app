
const tbody = document.querySelector("#table tbody")

function generateEstimateNumber(){
const num = Math.floor(Math.random()*9000)+1000
document.getElementById("estimateNumber").value = "OR" + num
}

generateEstimateNumber()

document.getElementById("date").value = new Date().toISOString().split("T")[0]

function addRow(){

const row = document.createElement("tr")

row.innerHTML = `
<td><input></td>
<td><input type="number" value="0"></td>
<td><input type="number" value="0"></td>
<td><input type="number" value="0"></td>
<td><input type="number" value="0"></td>
<td class="rowTotal">0</td>
<td><button onclick="removeRow(this)">X</button></td>
`

tbody.appendChild(row)

row.querySelectorAll("input").forEach(i=>{
i.addEventListener("input",calculate)
})

calculate()
}

function removeRow(btn){
btn.parentElement.parentElement.remove()
calculate()
}

document.getElementById("percent").addEventListener("input",calculate)

function calculate(){

let subtotal = 0

document.querySelectorAll("#table tbody tr").forEach(row=>{

const qty = Number(row.children[1].querySelector("input").value)
const price = Number(row.children[2].querySelector("input").value)

const hours = Number(row.children[3].querySelector("input").value)
const rate = Number(row.children[4].querySelector("input").value)

let total = 0

if(hours>0 && rate>0){
total = hours * rate
}else{
total = qty * price
}

row.querySelector(".rowTotal").innerText = total.toFixed(2)

subtotal += total

})

document.getElementById("subtotal").innerText = subtotal.toFixed(2)

const percent = Number(document.getElementById("percent").value)

const adjustment = subtotal * (percent/100)

document.getElementById("adjustment").innerText = adjustment.toFixed(2)

const finalTotal = subtotal + adjustment

document.getElementById("finalTotal").innerText = finalTotal.toFixed(2)

}

function saveEstimate(){

const data = {
number: document.getElementById("estimateNumber").value,
client: document.getElementById("clientName").value,
total: document.getElementById("finalTotal").innerText
}

let estimates = JSON.parse(localStorage.getItem("estimates") || "[]")

estimates.push(data)

localStorage.setItem("estimates", JSON.stringify(estimates))

alert("Estimate saved")
}

function loadEstimates(){

let estimates = JSON.parse(localStorage.getItem("estimates") || "[]")

let html = "<h3>Saved Estimates</h3>"

estimates.forEach(e=>{
html += `<p>${e.number} - ${e.client} - $${e.total}</p>`
})

document.getElementById("savedList").innerHTML = html

}
