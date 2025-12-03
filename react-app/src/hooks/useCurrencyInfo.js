import {useEffect, useState} from "react";

async function useCurrencyInfo(currency) {
    let today = new Date();

    let month = String(today.getMonth() + 1);
    if(month.length === 1) month = '0' + month;
    let day = String(today.getDate());
    if(day.length === 1) day = '0' + day;

    let date = `${today.getFullYear()}-${month}-${day}`;
    let data = null;
    await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${date}/v1/currencies/${currency}.json`)
    .then(res => res.json())
    .then(res => data = res[currency])
    .catch(err => data = null);
    return data;
}

export default useCurrencyInfo;