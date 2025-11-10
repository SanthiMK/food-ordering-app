import RestaruntCard from "./RestaruntCard";
import Shimmer from "./Shimmer";
import { useState } from "react";
import { Link } from "react-router";
import useRestaurentList from "../utils/useRestaurentList";
import useOnlineStatus from "../utils/useOnelineStatus";

const RestaruntContainer = () => {
  const { restaruntList, filteredRestaruntList, setFilteredRestaruntList } =
    useRestaurentList();

  const [searchText, setSearchText] = useState("");
  const onlineStatus = useOnlineStatus();
  const RestaruntCardWithPromotionLabel = withPromotionLabel(RestaruntCard);

  if (!onlineStatus) {
    return (
      <h1 className="text-2xl font-bold text-red-600 text-center p-8">
        🔴 You are offline! Please check your internet connection.
      </h1>
    );
  }
  // Conditional Rendering.
  return filteredRestaruntList.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="px-4">
      <div className="flex justify-center my-5 items-center space-x-2">
        <input
          data-testid="search-input"
          type="text"
          className="w-96 py-2.5 px-4 rounded-lg border border-gray-300 transition-colors duration-300 focus:outline-none focus:border-green-300 m-0"
          placeholder="Search restaurants..."
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
          }}
        />
        <button
          className="py-2.5 px-5 bg-green-300 text-black rounded-lg border-none cursor-pointer ml-2.5 transition-colors duration-300 font-bold hover:bg-green-400"
          onClick={() => {
            const filteredList = restaruntList.filter((restarunt) =>
              restarunt.name.toLowerCase().includes(searchText.toLowerCase())
            );
            setFilteredRestaruntList(filteredList);
          }}
        >
          Search
        </button>
        <button
          className="py-2.5 px-5 bg-green-300 text-black rounded-lg border-none cursor-pointer ml-2.5 transition-colors duration-300 font-bold hover:bg-green-400"
          onClick={() => {
            const filteredList = restaruntList.filter(
              (restarunt) => restarunt.avgRating > 4.5
            );
            setFilteredRestaruntList(filteredList);
          }}
        >
          Top Rated Restaurant
        </button>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(208px,1fr))] gap-4 p-4 mb-5">
        {filteredRestaruntList.map((restarunt) => (
          <Link
            to={`/restaurant/${restarunt.id}`}
            key={restarunt.id}
            className="flex flex-col no-underline text-black h-full"
          >
            {restarunt.promoted ? (
              <RestaruntCardWithPromotionLabel restarunt={restarunt} />
            ) : (
              <RestaruntCard restarunt={restarunt} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export const withPromotionLabel = (RestaruntCard) => {
  return (props) => {
    return (
      <div className="relative h-full">
        <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded-md absolute -top-2 z-10 shadow-md">
          Promoted
        </span>
        <div className="h-full">
          <RestaruntCard {...props} />
        </div>
      </div>
    );
  };
};

export default RestaruntContainer;
