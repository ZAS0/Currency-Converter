import { useState } from "react";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  let date = new Date();
  date = date.toISOString().split("T")[0];
  const currencyInfo = useCurrencyInfo(from, date);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    if (amount > 0) {
      setConvertedAmount(Number(amount) * currencyInfo[to]);
    } else if (amount == 0) {
      setConvertedAmount(0);
    }
  };

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://plus.unsplash.com/premium_photo-1681487767138-ddf2d67b35c1?q=80&w=955&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/10">
          <h2
            className="
      text-blue-700 bg-clip-text
      text-2xl md:text-3xl font-extrabold text-center mb-3
    "
          >
            Currency Converter
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                onAmountChange={(amount) => setAmount(amount)}
                selectCurrency={from}
                amountDisabled={false}
                currencyDisabled={false}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                onClick={swap}
                className="   absolute left-1/2 -translate-x-1/2 -translate-y-1/2
    border-2 border-white rounded-md 
    bg-blue-600 text-white px-2 py-0.5
    hover:bg-blue-700 hover:scale-105 hover:shadow-lg
    transition duration-200 ease-in-out cursor-pointer
"
              >
                swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisabled={false}
                currencyDisabled={false}
              />
            </div>
            <button
              type="submit"
              className="    w-full bg-blue-600 text-white px-4 py-3 rounded-lg cursor-pointer
    hover:bg-blue-700 hover:scale-105
    transition-transform duration-200"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
