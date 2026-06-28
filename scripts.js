const form = document.getElementById("converteForm")
const amountInput = document.getElementById("amount")
const fromCurrency = document.getElementById("fromCurrency")
const convertdAmount = document.getElementById("convertedAmount")
const toCurrency = document.getElementById("toCurrency")
const loading = document.querySelector(".loading")
const result = document.querySelector(".result")
const error = document.querySelector(".error")

const API_URL = "https://api.exchangerate-api.com/v4/latest/"

async function convertMoney(){

    loading.style.display = "block"
    result.innerHTML = "" // Limpa o resultado anterior antes de começar

    try {
        const response = await fetch(API_URL + fromCurrency.value)
        const data = await response.json()

        const rate = data.rates[toCurrency.value]
        const convertedValue = (amountInput.value * rate).toFixed(2)

        convertdAmount.value = convertedValue

        // CORRIGIDO: de amount.value para amountInput.value
        result.innerHTML = `
        <div>
            ${amountInput.value} ${fromCurrency.value} = ${convertdAmount.value} ${toCurrency.value}
        </div>
        <div>
            Taxa: 1 ${fromCurrency.value} = ${rate} ${toCurrency.value}
        </div>
        `
    } 
    catch (error){
        alert("Falha no servidor")
    }
    finally {
        // ADICIONADO: Esconde o loading independente de dar certo ou errado
        loading.style.display = "none"
    }
}

form.addEventListener("submit", function(event) {
    event.preventDefault()
    convertMoney()
})