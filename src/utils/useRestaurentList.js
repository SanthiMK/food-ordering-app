import { GET_RESTAURANTS_URL } from "../utils/constants";
import { useState, useEffect } from "react";

const useRestaurentList = () => {
  // Array destructuring which is similar to below commented code
  // const array = useState(restarunts)
  // const restaruntList = array[0];
  // const setRestaruntList = array[1];
  const [restaruntList, setRestaruntList] = useState([]);
  const [filteredRestaruntList, setFilteredRestaruntList] = useState([]);

  useEffect(() => {
    fetchRestarunts();
  }, []);

  const fetchRestarunts = async () => {
    //API call commenting due to CORS issue block
    const response = await fetch(GET_RESTAURANTS_URL);
    const json = await response.json();
    const restaruntList = json?.data?.cards
      .map((card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants)
      .filter((rest) => rest !== undefined)
      .flat();
    const restaruntInfo = restaruntList.map((restarunt) => restarunt.info);

    // Remove duplicates by id
    const uniqueRestaruntInfo = restaruntInfo.filter(
      (restarunt, index, array) =>
        array.findIndex((item) => item.id === restarunt.id) === index
    );

    // For testing promoted label
    uniqueRestaruntInfo[0].promoted = true;
    uniqueRestaruntInfo[4].promoted = true;
    uniqueRestaruntInfo[7].promoted = true;

    setRestaruntList(uniqueRestaruntInfo);
    setFilteredRestaruntList(uniqueRestaruntInfo);
  };

  return { restaruntList, filteredRestaruntList, setFilteredRestaruntList };
};

export default useRestaurentList;
