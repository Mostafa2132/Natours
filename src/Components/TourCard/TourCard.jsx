import { Link } from "react-router-dom";

export default function TourCard({ tour }) {
  return (
    <div className="tour_card  bg-white rounded-lg relative shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      {/* Image Header */}
      <div className="relative w-full h-72 overflow-hidden">
        {/* الصورة مع القص */}
        <img
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 65%, 0% 100%)", // قص مايل تحت
          }}
          src={tour.img}
          className="w-full h-full object-cover"
          alt={tour.title}
        />

        {/* Overlay مطابق تمامًا للقص */}
        <div
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 65%, 0% 100%)",
          }}
          className="absolute inset-0 bg-green-600/50"
        >
          {/* Discount */}
          {tour.discount && (
            <div className="discount absolute -top-0 right-0 bg-green-600 text-white py-1 px-3">
              {tour.discount > 0 ? `${tour.discount}% OFF` : null}
            </div>
          )}
        </div>

        {/* النص فوق الـ Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-end pr-6 text-right">
          <div className="mt-14">
            <h2 className="text-white text-2xl font-bold bg-green-600/50 tracking-wide ">
              {tour.title}
            </h2>
            <h2 className="text-white text-2xl font-bold tracking-wide bg-green-600 px-3 inline-block">
              {""} {tour.subTitle}
            </h2>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="content p-5">
        <h3 className="uppercase font-semibold text-gray-700 text-sm mb-1">
          {tour.diffculty} {tour.duration}
        </h3>
        <p className="text-gray-500 italic mb-4">{tour.des}</p>

        <div className="grid grid-cols-2 gap-3 text-gray-600 text-sm">
          <p className="flex items-center gap-2">
            <i className="fa fa-location-dot text-green-600"></i>{" "}
            {tour.location}
          </p>
          <p className="flex items-center gap-2">
            <i className="fa fa-calendar text-green-600"></i> {tour.time}
          </p>
          <p className="flex items-center gap-2">
            <i className="fa fa-map text-green-600"></i> {tour.stopTimes} stops
          </p>
          <p className="flex items-center gap-2">
            <i className="fa fa-users text-green-600"></i> {tour.numsOfPeople}{" "}
            people
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-100 bottom-0 w-full">
        <div className="flex items-center justify-between p-4">
          <div className=" text-sm text-gray-700">
            <p className="mb-1 inline-block">
              {tour.discount > 0 ? (
                <div className="flex items-center">
                  <p className="line-through inline-block text-gray-600 me-2">
                    ${tour.price}
                  </p>
                  <p className="inline-block text-green-600 font-semibold">
                    ${tour.price - (tour.price * tour.discount) / 100}
                  </p>
                </div>
              ) : (
                <p className="inline-block text-green-600 font-semibold">
                  ${tour.price}
                </p>
              )}
            </p>{" "}
            per person
            <p>
              <span className="font-semibold">{tour.rate} rating</span> (
              {tour.numsOfRates})
            </p>
          </div>
          <Link to={`/tours/${tour.id}`} className="bg-green-600 text-white font-medium px-5 py-2 rounded-full shadow hover:bg-green-700 transition">
            DETAILS
          </Link>
        </div>
      </div>
    </div>
  );
}
