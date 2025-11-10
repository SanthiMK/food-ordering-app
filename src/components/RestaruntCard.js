import { CDN_URL } from "../utils/constants";

const RestaruntCard = (props) => {
  const { restarunt } = props; // destructuring props
  const { name, cloudinaryImageId, cuisines, avgRating, costForTwo } =
    restarunt; // destructuring restarunt object
  const deliveryTime = restarunt?.sla?.deliveryTime;
  return (
    <div data-testid="restarunt-card" className="w-52 h-full m-0 p-2.5 cursor-pointer flex flex-col bg-green-200 rounded-xl hover:bg-green-300 transition-all duration-200">
      <img
        className="w-full h-36 mb-1 object-cover rounded-lg shrink-0"
        alt="Restaurant Logo"
        src={`${CDN_URL}${cloudinaryImageId}`}
      ></img>
      <h3 className="mt-0.5 mb-0.5 leading-tight font-semibold text-gray-800 shrink-0">
        {name}
      </h3>
      <p className="mt-0.5 mb-2 leading-tight overflow-hidden text-ellipsis line-clamp-3 text-gray-600 text-sm grow">
        {cuisines.join(", ")}
      </p>
      <div className="mt-auto space-y-1 shrink-0">
        <p className="mt-0.5 mb-0.5 leading-tight text-sm font-medium text-yellow-600">
          ⭐ {avgRating} Stars
        </p>
        <p className="mt-0.5 mb-0.5 leading-tight text-sm text-gray-700">
          {deliveryTime} mins
        </p>
        <p className="mt-0.5 mb-0.5 leading-tight text-sm font-medium text-green-700">
          {costForTwo}
        </p>
      </div>
    </div>
  );
};

export default RestaruntCard;
