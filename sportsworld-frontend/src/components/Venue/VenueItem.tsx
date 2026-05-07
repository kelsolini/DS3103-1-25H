import { useContext } from "react";
import { VenueContext } from "../../contexts/VenueContext";
import { type IVenue } from "../../interfaces/IVenue";
import type { IVenueContext } from "../../interfaces/IVenueContext";

const VenueItem = ({ venue }: { venue: IVenue }) => {

    const { deleteVenue } = useContext(VenueContext) as IVenueContext;

    const handleDelete = async () => {
        console.log("Deleting venue with id:", venue.id);
        const idInput = Number(venue.id);
        await deleteVenue(idInput)
        // await VenueService.deleteVenue(idInput);
    }

    console.log(venue.image)

    return (
      <article className="bg-white rounded-lg shadow p-4 flex flex-col space-y-3">
  <header className="flex justify-between items-center">
    <h2 className="text-lg font-semibold">{venue.name}</h2>
    <span className="text-sm text-gray-500">Id: {venue.id}</span>
  </header>

  <p className="text-sm text-gray-700">Kapasitet: {venue.capacity}</p>

  <figure className="overflow-hidden rounded-md">
    <img
      src={`http://localhost:5279/images/venue/${venue.image}`}
      alt={venue.name}
      className="w-full h-48 object-cover"
    />
  </figure>

  <div className="flex flex-col gap-2">
    <button
      type="button"
      onClick={handleDelete}
      className="w-full py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition font-medium"
    >
      Slett
    </button>
  </div>
</article>
    );
}

export default VenueItem;
