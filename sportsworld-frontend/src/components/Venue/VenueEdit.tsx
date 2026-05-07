import { useRef, useContext, useState, type ChangeEvent } from "react";
import type { IVenue } from "../../interfaces/IVenue";
import type { IVenueContext } from "../../interfaces/IVenueContext";
import { VenueContext } from "../../contexts/VenueContext";

const VenueEdit = () => {

    const { putVenue, fetchVenueById, idVenue } = useContext(VenueContext) as IVenueContext;

    const idInput = useRef<HTMLInputElement | null>(null);
    const nameInput = useRef<HTMLInputElement | null>(null);
    const capacityInput = useRef<HTMLInputElement | null>(null);

    const [statusMessage, setStatusMessage] = useState<string>("");
    const [image, setImage] = useState<File | null>(null);
    const [venueId, setVenueId] = useState(0);
    const [latestFetchedVenue, setLatestFetchedVenue] =
        useState<IVenue | null>(null);

    const restorBackVenue = () => {
        if (latestFetchedVenue) {
            idInput.current!.value = "0";
            nameInput.current!.value = latestFetchedVenue.name;
            capacityInput.current!.value = String(latestFetchedVenue.capacity)
        }
    };


    const getVenueById = async () => {
        if (idInput.current && idInput.current.value.trim() !== "") {
            const idParesed = Number(idInput.current.value);
            if (!isNaN(idParesed)) {
                const response = await fetchVenueById(idParesed);
                if (response.success) {
                    if (idInput.current != null &&
                        nameInput.current != null &&
                        capacityInput.current != null
                    ) {
                        setLatestFetchedVenue(response.data)
                        nameInput.current.value = response.data?.name || "";
                        capacityInput.current.value = String(response.data?.capacity) || "0";
                    }
                } else {
                    setStatusMessage("ID finnes ikke");
                }
            }
        }
    };

    const changeNewImage = (e: ChangeEvent<HTMLInputElement>) => {
        const { files } = e.target;
        if (files && files.length > 0) {
            setImage(files[0]);
        }
    };

    const editVenue = async () => {
        if (
            idInput.current &&
            nameInput.current &&
            capacityInput.current
        ) {
            if (nameInput.current.value.trim() == "") return [setStatusMessage("Fyll inn navn"), restorBackVenue()]
            if (capacityInput.current.value.trim() == "") return [setStatusMessage("Fyll inn kapasitet"), restorBackVenue()];
            if (Number(capacityInput.current.value.trim()) <= 0) return [setStatusMessage("Kan ikke ha null i kapasitet"), restorBackVenue()];
            const editedVenue: IVenue = {
                id: venueId,
                name: nameInput.current.value.trim(),
                capacity: Number(capacityInput.current.value),
                image: image ? image.name : idVenue?.image ?? ""
            };

            await putVenue(editedVenue, image!);

            // reset
            idInput.current.value = "0";
            nameInput.current.value = "";
            capacityInput.current.value = "";
            setImage(null);
            setStatusMessage("Redigering fullført");
        } else {
            setStatusMessage("Fyll inn alle feltene");
        }
    }

    const countVenues = (e: ChangeEvent<HTMLInputElement>) => {
        let countHandler = Number(e.target.value);
        if (countHandler < 0) {
            countHandler = 0;
        }
        setVenueId(countHandler);
    }

    setTimeout(() => {
        setStatusMessage("");
    }, 3000);

    return (
        <section className="max-w-md mx-auto p-6 bg-white rounded-lg shadow space-y-4">
            <h3 className="text-xl font-semibold text-center">Rediger Venue</h3>

            <form className="flex flex-col gap-4">
                <div className="flex flex-col">
                    <label className="mb-1 text-sm font-medium">Venue ID</label>
                    <div className="flex gap-2">
                        <input
                            ref={idInput}
                            type="number"
                            value={venueId}
                            onChange={countVenues}
                            placeholder="Skriv ID"
                            className="flex-1 border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            type="button"
                            onClick={getVenueById}
                            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                        >
                            Search
                        </button>
                    </div>
                </div>

                <div className="flex flex-col">
                    <label className="mb-1 text-sm font-medium">Navn</label>
                    <input
                        ref={nameInput}
                        type="text"
                        placeholder="Venue navn"
                        className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="flex flex-col">
                    <label className="mb-1 text-sm font-medium">Kapasitet</label>
                    <input
                        ref={capacityInput}
                        type="number"
                        placeholder="Venue kapasitet"
                        className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="flex flex-col">
                    <label className="mb-1 text-sm font-medium">Bilde</label>
                    <input
                        type="file"
                        onChange={changeNewImage}
                        className="border rounded px-2 py-1 text-sm"
                    />
                </div>

                <button
                    type="button"
                    onClick={editVenue}
                    className="w-full py-2 bg-green-500 text-white rounded hover:bg-green-600 transition font-medium"
                >
                    Rediger Venue
                </button>


                <p className={`text-sm text-center ${statusMessage.includes("full") ? "text-green-600" : "text-red-500"}`}>
                    {statusMessage}
                </p>

            </form>
        </section>
    );
}

export default VenueEdit;