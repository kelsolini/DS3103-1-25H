import VenueList from "../components/Venue/VenueList";
import VenueNew from "../components/Venue/VenueNew";

const AddVenuePage = () => {
    return (
        <section className="px-4 py-8 max-w-6xl mx-auto space-y-8">
           
            <article>
                <VenueNew />
            </article>

            <section>
                <VenueList />
            </section>
        </section>
    );
}

export default AddVenuePage;