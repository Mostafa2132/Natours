import { Helmet } from "react-helmet";
import { pageOneCardsData } from "../../../Data/Data";
import TourCard from "../../Components/TourCard/TourCard";

export default function AllTours() {
  return (
    <>
      <Helmet>
        <title>Natours | All Tours</title>
        <meta name="description" content="Explore and book our amazing tours at Natours." />
      </Helmet>
    <div className="mt-24">
      <div className="header w-fit text-center mx-auto">
        <h1 className="text-3xl font-bold text-gray-900">
          All <span className="text-green-600">Tours</span>
        </h1>
        <p className="text-gray-600 mt-2">Explore and book our amazing tours</p>
      </div>

      <div className="max-w-[84rem] py-12 mx-auto">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pageOneCardsData.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </div>
    </div>
</>
  );
}
