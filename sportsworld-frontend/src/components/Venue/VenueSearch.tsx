import { useRef, useContext, useState} from "react";
import { VenueContext } from "../../contexts/VenueContext";
import type { IVenueContext } from "../../interfaces/IVenueContext";
import VenueItem from "./VenueItem";

const VenueSearch = () => {

    const capacityInput = useRef<HTMLInputElement | null>(null);
    const { fetchVenueByCapacity, capacityVenues } =
        useContext(VenueContext) as IVenueContext;
    const [statusMessage, setStatusMessage] = useState<string>("");

    const handleSearch = async () => {
        if (capacityInput.current && capacityInput.current.value !== "") {
            const capacity = Number(capacityInput.current.value);
            if (!isNaN(capacity)) {
                if (capacity <= 0) {
                    capacityInput.current.value = "";
                    return setStatusMessage("Kapasitet må være et positivt tall");
                }
                await fetchVenueByCapacity(capacity);
            }
        } else {
            setStatusMessage("Vennligst fyll inn kapasitet");
        }
    };

    const getVenueJSX = () => {
        return capacityVenues.map((venue, index) => (
            <VenueItem
                key={"venue" + index}
                venue={venue}
            />
        ));
    };

    setTimeout(() => {
        setStatusMessage("");
    }, 3000);

    return (
        <section className="max-w-md mx-auto space-y-4">
            <h2 className="text-xl font-semibold text-center">Søk på Venue</h2>

            <div className="flex flex-col gap-2">
                <label>Minimum kapasitet</label>
                <input
                    ref={capacityInput}
                    type="number"
                    placeholder="Skriv kapasitet"
                    className="border px-2 py-1 rounded"
                />
            </div>

            <button
                onClick={handleSearch}
                className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
                Søk
            </button>
                <p className={`text-sm text-center ${statusMessage.includes("lagt") ? "text-green-500" : "text-red-500"}`}>
                    {statusMessage}
                </p>
            <div className="space-y-3">
                {getVenueJSX()}
            </div>
        </section>
    );
};

export default VenueSearch;