import { useContext } from "react";
import type { IAthlete } from "../../interfaces/IAthlete";
import type { IAthleteContext } from "../../interfaces/IAthleteContext";
import { AthleteContext } from "../../contexts/AthleteContext";
import { FinanceContext } from "../../contexts/FinanceContext";

const AthleteItem = ({ athlete }: { athlete: IAthlete }) => {
  const { deleteAthelete, putPurchasedTrue, } = useContext(AthleteContext) as IAthleteContext;

  const financeContext = useContext(FinanceContext);
  if (!financeContext) return null;

  const { finance, updateFinance } = financeContext;
  // sletter athlete i db med bruk av id og context
  const handleDelete = async () => {
    if (athlete.id != null) await deleteAthelete(athlete.id);
  };
  //handle purchase 
  const handlePurchase = async () => {
    if (!finance || athlete.id == null) return;

    if (athlete.price > finance.moneyLeft) {
      alert("You don't have enough money!");
      return;
    }

    const newFinance = {
      ...finance,
      moneyLeft: finance.moneyLeft - athlete.price,
      numberOfPurchases: finance.numberOfPurchases + 1,
      moneySpent: finance.moneySpent + athlete.price,
    };

    await updateFinance(newFinance);

    const updatedAthlete: IAthlete = {
      ...athlete,
      purchaseStatus: true,
    };

    await putPurchasedTrue(updatedAthlete);
    //scroll til toppen så man vet det er utført 
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  //extra funksjon - selge tilbake figher - setter boolean false og får penger tilbake
  const handleSellFighter = async () => {
    if (!finance || athlete.id == null) return; // om ingen finance eller athlete id vil den ikke kjøre
    const newFinance = {
      ...finance,
      moneyLeft: finance.moneyLeft + athlete.price,
      numberOfPurchases: finance.numberOfPurchases + 0, // gjør ingenting med antall kjøp
      moneySpent: finance.moneySpent - athlete.price
    };

    await updateFinance(newFinance);

    const updatedAthlete: IAthlete = {
      ...athlete,
      purchaseStatus: false
    };
    //gjenbruker samme men sender med status false
    await putPurchasedTrue(updatedAthlete)
    //scroll til toppen så man vet det er utført 
    window.scrollTo({ top: 0, behavior: 'smooth' });

  }




  return (
    <article className="bg-white rounded-lg shadow p-4 flex flex-col space-y-3">
      <header className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">{athlete.name}</h2>
        {athlete.purchaseStatus && (
          <span className="text-xs font-semibold bg-green-200 px-2 py-1 rounded-full">
            Kjøpt
          </span>
        )}
      </header>

      <section className="text-sm text-gray-700 space-y-1">
        <p>ID: {athlete.id}</p>
        <p>Kjønn: {athlete.gender}</p>
        <p>Pris: {athlete.price} kr</p>
      </section>

      <figure className="w-full h-48">
        <img
          src={`http://localhost:5279/images/athlete/${athlete.image}`}
          alt={athlete.name}
          className="w-full h-full object-contain rounded-md"
        />
      </figure>

      <div className="flex flex-col gap-2">
        {!athlete.purchaseStatus && (
          <button
            disabled={athlete.purchaseStatus}
            onClick={handlePurchase}
            className="w-full py-2 border rounded-md hover:bg-blue-100 transition"
          >
            {athlete.purchaseStatus ? "Already Purchased" : "Purchase Athlete"}
          </button>
        )}

        <button
          onClick={handleDelete}
          className="w-full py-2 border rounded-md hover:bg-red-100 transition"
        >
          Slett
        </button>

        {athlete.purchaseStatus && (
          <button
            onClick={handleSellFighter}
            className="w-full py-2 border rounded-md hover:bg-green-100 transition"
          >
            Selg athlete
          </button>
        )}
      </div>
    </article>
  );
};

export default AthleteItem;
