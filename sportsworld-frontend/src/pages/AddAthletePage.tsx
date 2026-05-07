import AthleteList from "../components/Athlete/AthleteList";
import AthleteNew from "../components/Athlete/AthleteNew";

const AddAthletePage = () => {
    return (
     <section className="px-4 py-8 max-w-6xl mx-auto space-y-8">
  
  <article>
    <AthleteNew />
  </article>

  <AthleteList />
</section>
    );
}

export default AddAthletePage;