import { useRef, useContext, useState, type ChangeEvent } from "react";
import type { IAthlete } from "../../interfaces/IAthlete";
import type { IAthleteContext } from "../../interfaces/IAthleteContext";
import { AthleteContext } from "../../contexts/AthleteContext";

const AthleteEdit = () => {
  const { putAthlete, fetchAthleteById, idAthlete } = useContext(
    AthleteContext
  ) as IAthleteContext;

  const idInput = useRef<HTMLInputElement | null>(null);
  const nameInput = useRef<HTMLInputElement | null>(null);
  const genderInput = useRef<HTMLSelectElement | null>(null);
  const priceInput = useRef<HTMLInputElement | null>(null);
  const purchaseStatusInput = useRef<HTMLInputElement | null>(null);

  const [statusMessage, setStatusMessage] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  let [athletes, setAthletes] = useState(0);
  const [latestFetchedAthlete, setLatestFetchedAthlete] =
    useState<IAthlete | null>(null);

  const restorBackAthlete = () => {
    if (latestFetchedAthlete) {
      idInput.current!.value = "0";
      nameInput.current!.value = latestFetchedAthlete.name;
      genderInput.current!.value = latestFetchedAthlete.gender;
      priceInput.current!.value = String(latestFetchedAthlete.price);
      purchaseStatusInput.current!.checked =
        latestFetchedAthlete.purchaseStatus;
    }
  };

  const getAthleteById = async () => {
    if (idInput.current && idInput.current.value.trim() !== "") {
      const idParsed = Number(idInput.current.value);
      if (!isNaN(idParsed)) {
        //const response = await AthleteService.getAthleteById(idParsed);
        const response = await fetchAthleteById(idParsed);
        if (response.success) {
          if (
            idInput.current != null &&
            nameInput.current != null &&
            genderInput.current != null &&
            priceInput.current != null &&
            purchaseStatusInput.current != null
          ) {
            setLatestFetchedAthlete(response.data);
            nameInput.current.value = response.data?.name || "";
            genderInput.current.value = response.data?.gender || "";
            priceInput.current.value = String(response.data?.price) || "0";
            purchaseStatusInput.current!.checked =
              response.data?.purchaseStatus ?? false;

            console.log(latestFetchedAthlete);
          }
        } else {
          setStatusMessage("ID finnes ikke");
        }
      }
    }
  };

  const changeNewImage = (e: ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    if (files != null) {
      setImage(files[0]);
      console.log(files[0]);
    }
  };

  const editAthlete = async () => {
    if (
      idInput.current &&
      nameInput.current &&
      genderInput.current &&
      priceInput.current &&
      purchaseStatusInput.current
    ) {

      if (genderInput.current.value == "")
        return [setStatusMessage("Velg kjønn"), restorBackAthlete()];
      if (nameInput.current.value == "".trim())
        return [setStatusMessage("Fyll inn navn"), restorBackAthlete()];
      if (priceInput.current.value == "".trim()) {
        return [setStatusMessage("Fyll inn et tall"), restorBackAthlete()];
      }

      const id = Number(idInput.current.value.trim());
      const name = nameInput.current.value.trim();
      const gender = genderInput.current.value.trim();
      const price = Number(priceInput.current.value);
      const purchaseStatus = purchaseStatusInput.current.checked;

      const editedAthlete: IAthlete = {
        id: id,
        name: name,
        gender: gender,
        price: price,
        image: image ? image.name : idAthlete?.image ?? "",
        purchaseStatus: purchaseStatus,
      };

      await putAthlete(editedAthlete, image!);

      idInput.current.value = "0";
      nameInput.current.value = "";
      genderInput.current.value = "";
      priceInput.current.value = "";
      purchaseStatusInput.current.checked = false;

      setStatusMessage("Redigering fullført");
    } else {
      setStatusMessage("Alle Feltene må fylles inn");
    }
  };

  const countAthletes = (e: ChangeEvent<HTMLInputElement>) => {
    let countHandel = Number(e.target.value);
    if (countHandel < 0) {
      countHandel = 0;
    }
    setAthletes(countHandel);
  };

  setTimeout(() => {
    setStatusMessage("");
  }, 3000);

  return (
    <section className="bg-white rounded-lg shadow p-6 max-w-md mx-auto space-y-4">
  <h3 className="text-xl font-semibold text-gray-800 text-center">Rediger Athlete</h3>

  <form className="space-y-4">
    <div className="flex flex-col space-y-1">
      <label className="text-sm text-gray-700">Id:</label>
      <input
        ref={idInput}
        type="number"
        value={athletes}
        onChange={countAthletes}
        placeholder="Skriv ID"
        className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="button"
        onClick={getAthleteById}
        className="py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition mt-1"
      >
        Søk
      </button>
    </div>

    <div className="flex flex-col space-y-1">
      <label className="text-sm text-gray-700">Navn:</label>
      <input
        ref={nameInput}
        type="text"
        placeholder="Skriv navn"
        className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div className="flex flex-col space-y-1">
      <label htmlFor="gender-selectin" className="text-sm text-gray-700">Kjønn:</label>
      <select
        id="gender-selectin"
        ref={genderInput}
      className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select gender</option>
        <option value="Dame">Dame</option>
        <option value="Herre">Herre</option>
      </select>
    </div>

    <div className="flex flex-col space-y-1">
      <label className="text-sm text-gray-700">Pris:</label>
      <input
        ref={priceInput}
        type="number"
        placeholder="Skriv pris"
        className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div className="flex flex-col space-y-1">
      <label className="text-sm text-gray-700">Bilde:</label>
      <input
        onChange={changeNewImage}
        type="file"
        className="block w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:border-0 file:rounded-md file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
      />
    </div>

    <div className="flex items-center gap-2">
      <input
        ref={purchaseStatusInput}
        type="checkbox"
        className="w-4 h-4"
      />
      <span className="text-sm text-gray-700">Kjøpt</span>
    </div>

    <button
      type="button"
      onClick={editAthlete}
      className="w-full py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition font-medium"
    >
      Rediger
    </button>

   
      <p className={`text-sm mt-2 text-center ${statusMessage.includes("full") ? "text-green-500" : "text-red-500"}`}>
        {statusMessage}
      </p>
  
  </form>
</section>
  );
};

export default AthleteEdit;