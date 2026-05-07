import { useContext, useRef, useState, type ChangeEvent } from "react";
import type { IVenue } from "../../interfaces/IVenue";
import { VenueContext } from "../../contexts/VenueContext";
import type { IVenueContext } from "../../interfaces/IVenueContext";

const VenueNew = () => {

  const nameInput = useRef<HTMLInputElement | null>(null);
  const capacityInput = useRef<HTMLInputElement | null>(null);
  const imageInput = useRef<HTMLInputElement | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("")

  const { saveVenue } = useContext(VenueContext) as IVenueContext;

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    if (files != null) {
      setImage(files[0]);
      console.log(files[0]);
    }
  };

  const handleSaveVenue = async () => {
    const name = nameInput.current?.value.trim() || "";
    const capacity = Number(capacityInput.current?.value) || 0;

    if (!name)
      return setStatusMessage("Fyll inn navn");
    if (!capacityInput.current?.value)
      return setStatusMessage("Fyll inn kapasitet");
    if (isNaN(capacity) || capacity <= 0)
      return setStatusMessage("kapasiteten må være et positivt tall");
    if (image == null)
      return setStatusMessage("Velg et bilde");

    const newVenue: IVenue = {
      name: name,
      capacity: capacity,
      image: image.name || ""
    };

    console.log(newVenue, image)

    await saveVenue(newVenue, image);
    setStatusMessage("Lagret Venue")

    // Reset
    if (nameInput.current && capacityInput.current) {
      nameInput.current.value = "";
      capacityInput.current.value = "";
      setImage(null);
      if (imageInput.current) {
        imageInput.current.value = "";
      }
    }
  };

  setTimeout(() => {
    setStatusMessage("");
  }, 3000);


  return (
    <section className="max-w-md mx-auto p-6 bg-white rounded-lg shadow space-y-4">
      <h2 className="text-xl font-semibold text-center">Ny Venue</h2>

      <form className="flex flex-col gap-4">
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium">Navn</label>
          <input
            ref={nameInput}
            type="text"
            placeholder="Skriv venue navn"
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium">Kapasitet</label>
          <input
            ref={capacityInput}
            type="number"
            placeholder="Skriv kapasitet"
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium">Bilde</label>
          <input
            ref={imageInput}
            onChange={changeHandler}
            type="file"
            className="border rounded px-2 py-1 text-sm"
          />
        </div>


        <p className={`text-sm text-center ${statusMessage.includes("Lagret") ? "text-green-600" : "text-red-500"}`}>
          {statusMessage}
        </p>


        <button
          type="button"
          onClick={handleSaveVenue}
          className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition font-medium"
        >
          Lagre ny venue
        </button>
      </form>
    </section>
  );
};

export default VenueNew;
