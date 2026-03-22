import { useEffect, useState } from "react";

function UseCurrencyConvertFun(currency) {
    const [data, setData] = useState({});

    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
            .then((res) => res.json())
            .then((res) => setData(res[currency]))
            .catch((err) => console.log("Error fetching rates:", err));
    }, [currency]); // Jab 'currency' badle, tabhi fetch ho

    return data;
}

export default UseCurrencyConvertFun;