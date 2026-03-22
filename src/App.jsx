import { useEffect, useState, useId, createContext } from 'react';
import './App.css'
import InputBox from './components/InputBox';
import UseCurrencyConvertFun from "./customhooks/UseCurrencyConvert.jsx"


export const currencyContext = createContext();

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyData = UseCurrencyConvertFun(from);

  useEffect(() => {
    if (currencyData && currencyData[to]) {
      setConvertedAmount(amount * currencyData[to]);
    }
  }, [amount, from, to, currencyData]);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  return (
    <>
      <div className="flex flex-col w-screen h-screen  box-border bg-amber-600">
        <h1 className='text-3xl text-center mt-8 font-bold tracking-normal '>Currency Convertor App</h1>
        <div className="flex justify-center w-full h-full">
          <div className="mt-15">
            <InputBox
              labelFromTo="From"
              amount={amount}
              selectedCurrency={from}
              onAmountChange={(val) => setAmount(val)}
              onCurrencyChange={(val) => setFrom(val)}
            />
            <div className="relative w-full h-0.5 z-10 text-shadow-fuchsia-300">
              <button
                onClick={swap}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
              >
                SWAP
              </button>
            </div>

            <InputBox
              labelFromTo="To"
              amount={convertedAmount}
              selectedCurrency={to}
              onAmountChange={() => { }}
              onCurrencyChange={(curr) => setTo(curr)}


            />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
