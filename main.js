console.log("Main.js working")

const populate = async (value, currency) => {
    let myStr = ""
    const url = "https://api.currencyapi.com/v3/latest?apikey=cur_live_wsEtdFrxqvb0nDkoa1bGOo14IcudbRhPrPxnfaem&base_currency=" + currency;

    console.log("Currency:", currency);
    console.log("URL:", url);

    let response = await fetch(url)
    let rJson = await response.json()
    document.querySelector(".output").style.display = "block"
    console.log(rJson)
    for (let key of Object.keys(rJson["data"])) {
        myStr += ` <tr>
                        <td>${key}</td>
                        <td>${rJson["data"][key]["code"]}</td>
                        <td>${Math.round(rJson["data"][key]["value"] * value)}</td>
                    </tr>
                    `

    }
    const tableBody = document.querySelector("tbody");
    tableBody.innerHTML = myStr;

}
const btn = document.querySelector(".btn")
btn.addEventListener("click", (e) => {
    e.preventDefault()
    const value = parseInt(document.querySelector("input[name='quantity']").value);
    const currency = document.querySelector("#currency").value;
    populate(value, currency)
})

