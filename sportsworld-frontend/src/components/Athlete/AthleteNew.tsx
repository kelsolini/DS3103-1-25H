import { useContext, useRef, useState, type ChangeEvent } from "react";
import type { IAthlete } from "../../interfaces/IAthlete";
import { AthleteContext } from "../../contexts/AthleteContext";
import type { IAthleteContext } from "../../interfaces/IAthleteContext";

const NewAthlete = () => {

    const nameInput = useRef<HTMLInputElement | null>(null);
    const genderInput = useRef<HTMLSelectElement | null>(null);
    const priceInput = useRef<HTMLInputElement | null>(null);
    const imageInput = useRef<HTMLInputElement | null>(null);
    const [image, setImage] = useState<File | null>(null);
    const [statusMessage, setStatusMessage] = useState<string>("");
    // purchaseStatus skal være false som default
    // const purchaseStatus = useRef<HTMLInputElement>(false);

    const { saveAthlete } = useContext(AthleteContext) as IAthleteContext;

    const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        const { files } = e.target;
        if (files != null) {
            setImage(files[0]);
        }
    }

    const handleSaveAthlete = async () => {
        const name = nameInput.current?.value.trim() || "";
        const gender = genderInput.current?.value || "";
        const price = Number(priceInput.current?.value) || 0;

        // validering
        if (!name)
            return setStatusMessage("Fyll inn navn");
        if (!gender)
            return setStatusMessage("Velg kjønn");
        if (!priceInput.current?.value)
            return setStatusMessage("Fyll inn et tall");
        if (isNaN(price) || price <= 0)
            return setStatusMessage("Prisen må være et positivt tall");
        if (image == null)
            return setStatusMessage("Velg et bilde");

        const newAthlete: IAthlete = {
            name: name,
            gender: gender,
            price: price,
            image: image.name || "",
            purchaseStatus: false
        }

        await saveAthlete(newAthlete, image);
        setStatusMessage("Lagret athlete");
        // reset
        if (nameInput.current && genderInput.current && priceInput.current) {
            nameInput.current.value = "";
            genderInput.current.value = "";
            priceInput.current.value = "";
            setImage(null);
            if (imageInput.current) {
                imageInput.current.value = "";
            }
        }
    }

    // fjerner statusmelding etter 3 sekunder
    setTimeout(() => {
        setStatusMessage("");
    }, 3000);


    return (
       <section className="bg-white rounded-lg shadow p-6 max-w-md mx-auto space-y-4">
  <h2 className="text-xl font-semibold text-gray-800 text-center">New Athlete</h2>

  <form className="space-y-4">
    <div className="flex flex-col space-y-1">
      <label className="text-sm text-gray-700">Navn</label>
      <input
        placeholder="Navn"
        ref={nameInput}
        type="text"
        className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div className="flex flex-col space-y-1">
      <label htmlFor="gender-selectin" className="text-sm text-gray-700">Kjønn</label>
      <select
        id="gender-selectin"
        ref={genderInput}
        className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Velg kjønn</option>
        <option value="Dame">Dame</option>
        <option value="Herre">Herre</option>
      </select>
    </div>

    <div className="flex flex-col space-y-1">
      <label className="text-sm text-gray-700">Pris</label>
      <input
        placeholder="Skriv inn beløp"
        ref={priceInput}
        type="number"
        className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div className="flex flex-col space-y-1">
      <label className="text-sm text-gray-700">Bilde</label>
      <input
        ref={imageInput}
        onChange={changeHandler}
        type="file"
        className="block w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:border-0 file:rounded-md file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
      />
    </div>

      <p className={`text-sm mt-2 text-center ${statusMessage.includes("Lag") ? "text-green-500" : "text-red-500"}`}>
        {statusMessage}
      </p>
  

    <button
      type="button"
      onClick={handleSaveAthlete}
      className="w-full py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition font-medium"
    >
      Lagre ny athlete
    </button>
  </form>
</section>
    );
}

export default NewAthlete;