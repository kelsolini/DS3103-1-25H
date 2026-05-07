import { useContext, useState, useRef } from "react";
import { FinanceContext } from "../../contexts/FinanceContext";
import type { IFinanceContext } from "../../interfaces/IFinanceContext";

const Numbers = () => {
  const amountRef = useRef<HTMLInputElement>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const financeContext = useContext(FinanceContext) as IFinanceContext;

  if (!financeContext) return <p>Laster inn finance...</p>;

  const { finance, updateFinance } = financeContext;

  const handleAddMoney = async () => {
    if (!amountRef.current) return;

    const amountToAdd = parseFloat(amountRef.current.value);
    if (isNaN(amountToAdd) || amountToAdd <= 0) {
      return setStatusMessage("Skriv inn gyldig beløp");
    } else{
      setStatusMessage("Beløp lagt til!");
    }

    const updatedFinance = finance
      ? { ...finance, moneyLeft: finance.moneyLeft + amountToAdd }
      : { id: 0, moneyLeft: amountToAdd, numberOfPurchases: 0, moneySpent: 0 };

    await updateFinance(updatedFinance);
    amountRef.current.value = "";
  };

  setTimeout(() => {
    setStatusMessage("");
  }, 3000);

  return (
    <div>
      {finance ? (
        <table className="table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2">Saldo</th>
              <th className="border border-gray-300 px-4 py-2">Antall kjøp</th>
              <th className="border border-gray-300 px-4 py-2">Brukt</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2">{finance.moneyLeft} kr</td>
              <td className="border border-gray-300 px-4 py-2">{finance.numberOfPurchases}</td>
              <td className="border border-gray-300 px-4 py-2">{finance.moneySpent} kr</td>
            </tr>
          </tbody>
        </table>
      ) : (
        <p>ikke noe data enda, legg til</p>
      )}

      <div className="mt-2 flex items-center gap-2">
        <input
          ref={amountRef}
          type="number"
          placeholder="Skriv ønsket beløp"
          className="border px-2 py-1 rounded"
        />
        <button
          className="px-3 py-1 bg-green-600 text-white rounded"
          onClick={handleAddMoney}
        >Legg til</button>
      </div>
      <p className={statusMessage.includes("lagt") ? "text-green-500 text-sm mt-2" : "text-red-500 text-sm mt-2"}>{statusMessage}</p>
    </div>
  );
};

export default Numbers;
