// const URL = "https://cat-fact.herokuapp.com/facts";
// const factpara = document.querySelector("#fact");
// const btn = document.querySelector("#btn");

// // const getFacts = async () => {
// //     console.log("getting data...");
// //     let response = await fetch(URL);
// //     console.log(response); //JSON format
// //     let data = await response.json();
// //     factpara.innerText = data[2].text;
// // };
  
// function getFacts() {
//     fetch(URL)
//     .then((Response) => {
//          return Response.json();
//     })
//     .then((data) => {
//         console.log(data);
//         factpara.innerText = data[2].text;
//     });
// }
// btn.addEventListener("click", get);

              //CURRENCY CONVERTER

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button"); 
const fromCurr = document.querySelector(".from select"); 
const toCurr = document.querySelector(".to select"); 
const msg = document.querySelector(".msg");

for (let select of dropdown) {
    for (currcode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currcode;
        newOption.value = currcode;
        if (select.name === "from" && currcode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currcode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    }); 
}

const updateFlag = (element) => {
    let currcode = element.value;
    let countrycode = countryList[currcode];
    let newSrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }
    
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalAmount = (amtVal * rate).toFixed(2);
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
});


















































