import VenueEdit from "../components/Venue/VenueEdit";
import VenueList from "../components/Venue/VenueList";
import VenueSearch from "../components/Venue/VenueSearch";

const VenuePage = () => {
    return (
        <main className="px-4 py-8 max-w-6xl mx-auto">

            <section className="space-y-6 mb-8">
                <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
                    <VenueSearch />
                </div>
                <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
                    <VenueEdit />
                </div>
            </section>

            <section>
                <VenueList />
            </section>
        </main>
    );
}

export default VenuePage;