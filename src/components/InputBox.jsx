import React, { useId, useState } from "react";
import UseCurrencies from "../customhooks/UseCurrency.jsx";

const InputBox = ({
    labelFromTo,
    amount,
    idOfSelect,
    onCurrencyChange,
    selectedCurrency,
    onAmountChange,
    amountDisabled = false
}) => {
    const useCurrenciesName = UseCurrencies();
    const amountId = useId();




    return (
        <>
            <div className="relative w-xl border p-4">
                <div className="flex justify-between pb-4">
                    <label
                        className="absolute bg-blue-500 -left-11 z-10 border px-5 pb-1 shadow shadow-black rounded-sm text-xl text-white"
                        htmlFor={idOfSelect}
                    >
                        {labelFromTo}
                    </label>
                    <select
                        className="border ml-14 mr-2 rounded"
                        name=""
                        id={idOfSelect}
                        value={selectedCurrency}
                        onChange={(e) => {
                            onCurrencyChange && onCurrencyChange(e.target.value)
                        }}
                    >
                        {Object.keys(useCurrenciesName).map((objKey) => {
                            return (
                                <option className="" key={objKey} value={objKey}>
                                    {objKey.toUpperCase()} - {useCurrenciesName[objKey]}
                                </option>
                            );
                        })}
                    </select>
                    <input
                        className="border pl-3 rounded w-40 mr-2"
                        type="number"
                        name=""
                        id={amountId}
                        min={1}
                        value={amount}
                        onChange={(e) =>
                            onAmountChange(Number(e.target.value))
                        }
                    />
                </div>
                <div className="flex justify-between">
                    <label className="ml-17" htmlFor={idOfSelect}>
                        Currency Type
                    </label>
                    <label htmlFor="amountsec" className="mr-8">
                        Enter amount
                    </label>
                </div>
            </div>
        </>
    );
};

export default InputBox;
