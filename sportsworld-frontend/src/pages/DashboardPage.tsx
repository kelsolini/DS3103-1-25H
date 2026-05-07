import AthleteList from "../components/Athlete/AthleteList";
import { useContext } from "react";
import Numbers from "../components/finance/Numbers";
import { AthleteContext } from "../contexts/AthleteContext";

const DashboardPage = () => {
    const athleteContext = useContext(AthleteContext);

    if (!athleteContext) return <p>Laster athleter</p>;

    //filtrer ut med kjøpstatus
    const purchasedAthletes = athleteContext.athletes.filter(a => a.purchaseStatus);

    return (
        <>
            <div className="px-6 py-12 max-w-6xl mx-auto space-y-8">
                <div className="bg-white rounded-lg shadow p-6 max-w-md mx-auto">
                    <Numbers />
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-3xl font-semibold mb-4">Athletes kjøpt:</h3>
                    {purchasedAthletes.length > 0 ? (
                        <AthleteList athletes={purchasedAthletes} />
                    ) : (
                        <p className="text-gray-500">Null kjøp</p>
                    )}
                </div>
            </div>
        </>
    );
}

export default DashboardPage;