import { useContext } from "react";
import VenueItem from "./VenueItem";
import type { IVenueContext } from "../../interfaces/IVenueContext";
import { VenueContext } from "../../contexts/VenueContext";

const VenueList = () => {

    const { venues } = useContext(VenueContext) as IVenueContext;

    const getVenueJSX = () => {
        const venueJSX = venues.map((venue, index) => {
            return (
                <VenueItem
                    key={"venue" + index}
                    venue={venue}
                />
            );
        });
        return venueJSX;
    };

    return (
        <section className="max-w-6xl mx-auto p-4">
            <h3 className="text-xl font-semibold mb-4">Venues liste</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {getVenueJSX()}
            </div>
        </section>
    );
};

export default VenueList;
