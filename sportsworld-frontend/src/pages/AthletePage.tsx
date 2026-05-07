import { useContext } from "react";
import AthleteEdit from "../components/Athlete/AthleteEdit";
import AthleteList from "../components/Athlete/AthleteList";
import AthleteSearch from "../components/Athlete/AthleteSearch";
import type { IFinanceContext } from "../interfaces/IFinanceContext";
import { FinanceContext } from "../contexts/FinanceContext";

const AthletePage = () => {

    const financeContext = useContext(FinanceContext) as IFinanceContext;

    if (!financeContext) return <p>Loading finance...</p>;

    const { finance } = financeContext;
    return (
        <section className="px-4 py-8 max-w-6xl mx-auto space-y-8">
          
            <article>
                <AthleteSearch />
            </article>

            <div className="text-center">
                <p className="inline-block bg-blue-100 text-blue-800 font-medium px-4 py-2 rounded-lg shadow-sm text-base md:text-lg">
                    Saldo: {finance?.moneyLeft} kr
                </p>
            </div>

            <article>
                <AthleteEdit />
            </article>

            <section>
                <AthleteList />
            </section>
        </section>
    );
}

export default AthletePage;
