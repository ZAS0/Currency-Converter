//Creating a custom Hook
import { useEffect, useState } from "react";

function useCurrencyInfo(currency, date) {
  const [data, setData] = useState({});
  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${date}/v1/currencies/${currency}.json`
    )
      .then((response) => response.json())
      .then((response) => setData(response[currency]));
  }, [currency]);
  return data;
}

export default useCurrencyInfo;

/*
 * Custom hooks are just function that returns an array.
 * so we created something like that.
 */
