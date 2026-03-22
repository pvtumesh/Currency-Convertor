import { useState, useEffect } from "react";

function UseCurrencies() {
  
 const [data, setdata] = useState({});

  const currenciesUrl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json";

  useEffect(() => {
      const response = fetch(currenciesUrl);
      response.then((res) => res.json())
      .then((res) => setdata(res))
      .catch((err) => console.log(err)
      )
  }, []);
  
  return data;
}

export default UseCurrencies;