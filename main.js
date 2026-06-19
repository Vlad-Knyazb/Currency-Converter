


const somInput = document.getElementById('somInput')
const currencyBlocks = document.getElementById('currencyBlocks')

const usdValue = document.getElementById('usdValue')
const eurValue = document.getElementById('eurValue')
const cnyValue = document.getElementById('cnyValue')
const kztValue = document.getElementById('kztValue')
const rubValue = document.getElementById('rubValue')


const RATES = {
    usd: 89.50,   // 1 USD = 89.50 KGS
    eur: 96.20,   // 1 EUR = 96.20 KGS
    cny: 12.35,   // 1 CNY = 12.35 KGS
    kzt: 0.19,    // 1 KZT = 0.19 KGS
    rub: 0.98     // 1 RUB = 0.98 KGS
}


function formatCurrency(value) {
    return value.toFixed(2)
}


function updateConversion() {

    const somValue = parseFloat(somInput.value)

    if (somInput.value === '' || isNaN(somValue) || somValue <= 0) {
        currencyBlocks.classList.add('hidden')
        return
    }

    currencyBlocks.classList.remove('hidden')


    const usd = somValue / RATES.usd
    const eur = somValue / RATES.eur
    const cny = somValue / RATES.cny
    const kzt = somValue / RATES.kzt
    const rub = somValue / RATES.rub


    usdValue.textContent = formatCurrency(usd)
    eurValue.textContent = formatCurrency(eur)
    cnyValue.textContent = formatCurrency(cny)
    kztValue.textContent = formatCurrency(kzt)
    rubValue.textContent = formatCurrency(rub)
}


somInput.addEventListener('input', updateConversion)

updateConversion()