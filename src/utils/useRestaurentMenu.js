import { useState, useEffect } from "react";
import GET_MENU_ITEMS from "../utils/constants";
import mockMenuApiData from "../utils/mockMenuApiData";

const useRestaurentMenu = (restaurentId) => {
  const [restaurentMenu, setRestaurentMenu] = useState(null);

  const fetchMenuItems = async () => {
    // const data = await fetch(`${GET_MENU_ITEMS}${restaurentId}`);
    // const json = await data.json();
    // setRestaurentMenu(json);
    const json = mockMenuApiData;
    setRestaurentMenu(json);
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  return restaurentMenu;
};

export default useRestaurentMenu;
