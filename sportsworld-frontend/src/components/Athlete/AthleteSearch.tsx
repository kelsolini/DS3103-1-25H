import { useRef, useContext, useState } from "react";
import { AthleteContext } from "../../contexts/AthleteContext";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";
import AthleteItem from "./AthleteItem";
import AthleteQuantity from "./AthleteQuantity";



const AthleteSearch = () => {

    const nameInput = useRef<HTMLInputElement | null>(null);
    //importere athletes fra context
    const { athletes } = useContext(AthleteContext) as IAthleteContext;
    const [searched, setSearched] = useState<string>("");


    //bruker athletes fra context og setter dem
    const handleSearch = () => {
        if (nameInput.current?.value) {
            setSearched(nameInput.current.value);
        }
    };

    //Trenger ikke være async bare for ui
    const handleClear = () => {
        setSearched("")
        //nullstiller søkefelt 
        if (nameInput.current) nameInput.current.value = "";
    }

    //bruker det som alt er i contekst og søker etter dem
    const displayedAthletes = searched
        ? athletes.filter(a =>
            a.name.toLowerCase().includes(searched.toLowerCase())
        )
        : [];

    return (
        <section className="bg-white rounded-lg shadow p-6 space-y-4 max-w-md mx-auto">
            <h2 className="text-xl font-semibold text-center">Søk på athlete</h2>
            <label className="flex flex-col space-y-1 text-sm text-gray-700">
                søk på navn
                <input
                    ref={nameInput}
                    type="text"
                    placeholder="Skriv navn"
                    className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </label>

            <button
                onClick={handleSearch}
                className="w-full py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition font-medium"
            >
                Søk
            </button>

            {searched && (
                <div className="space-y-3 mt-4">
                    <p className="text-sm text-gray-600">du søkte etter: <span className="font-semibold">{searched}</span></p>
                    <button
                        onClick={handleClear}
                        className="px-3 py-1 border rounded-md hover:bg-gray-100 transition text-sm"
                    >
                        X Clear
                    </button>

                    <AthleteQuantity />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                        {displayedAthletes.map((athlete, index) => (
                            <AthleteItem key={"athlete" + index} athlete={athlete} />
                        ))}
                    </div>
                </div>
            )}
        </section>
    );

}

export default AthleteSearch;