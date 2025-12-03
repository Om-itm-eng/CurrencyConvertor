import {useEffect, useState} from "react";

async function useCurrencyInfo(currency) {
   let data = null;
    await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2025-12-02/v1/currencies/${currency}.json`)
    .then(res => res.json())
    .then(res => data = res[currency])
    .catch(err => data = null);
    console.log(1)
    return data;
}

export default useCurrencyInfo;