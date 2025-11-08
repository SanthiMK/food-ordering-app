import Shimmer from "./Shimmer";
import MenuCategory from "./MenuCategory";
import {
  CDN_URL,
  MENU_ITEM_IMAGE,
  ITEM_CATEGORY_TYPE,
} from "../utils/constants";
import { useParams } from "react-router";
import useRestaurentMenu from "../utils/useRestaurentMenu";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../store/cartSlice";

const RestaurentMenu = () => {
  const [expandedPanelIndex, setExpandedPanelIndex] = useState(null);
  const { restaurentId } = useParams();
  const restaurentMenu = useRestaurentMenu(restaurentId);
  const dispatch = useDispatch();

  if (!restaurentMenu) {
    return <Shimmer />;
  }

  const { name, cloudinaryImageId, costForTwo, cuisines } =
    restaurentMenu?.data?.cards[2]?.card?.card?.info;

  const menuItems =
    restaurentMenu?.data?.cards[2]?.groupedCard?.cardGroupMap?.REGULAR.cards
      .map((card) => card?.card?.card?.itemCards)
      .flat();

  const categories =
    restaurentMenu?.data?.cards[2]?.groupedCard?.cardGroupMap?.REGULAR.cards.filter(
      (card) => card?.card?.card["@type"] === ITEM_CATEGORY_TYPE
    );

  const handleAddItemToCart = (item) => {
    dispatch(addItem(item));
  };

  return (
    <div className="grow min-h-0 max-h-[calc(100vh-9rem)] overflow-y-auto overflow-x-hidden p-0 m-0">
      <div className="flex justify-between items-start py-8 px-10 border-b border-dashed border-gray-400 max-w-4xl mx-auto my-5">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{name}</h1>
          <p className="text-lg text-gray-600 mb-2 overflow-hidden text-ellipsis line-clamp-3">
            {cuisines.join(", ")}
          </p>
          <p className="text-lg font-semibold text-green-600">{costForTwo}</p>
        </div>
        <img
          className="w-52 h-36 object-cover rounded-lg ml-6"
          alt="Restaurant Logo"
          src={`${CDN_URL}${cloudinaryImageId}`}
        />
      </div>
      <div className="max-w-4xl mx-auto">
        <div className="py-1 px-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">All Dishes</h2>
          {menuItems?.map((item) => (
            <div
              key={item?.card?.info?.id}
              className="flex justify-between items-center py-5 border-b border-gray-100"
            >
              <div className="flex items-center gap-4">
                <img
                  className="w-24 h-20 object-cover rounded-md"
                  alt="Menu Item"
                  src={`${MENU_ITEM_IMAGE}${item?.card?.info?.imageId}.jpg`}
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">
                    {item?.card?.info?.name}
                  </h3>
                  <p className="text-base font-mono text-gray-600">
                    {item?.card?.info?.description}
                  </p>
                  <p className="text-base font-medium text-green-600">
                    Rs.{" "}
                    {item?.card?.info?.price / 100 ||
                      item?.card?.info?.defaultPrice / 100}
                  </p>
                </div>
              </div>
              <button
                className="py-2 px-6 border border-black rounded-md bg-white hover:bg-gray-50 transition-colors duration-200 font-medium"
                onClick={() => handleAddItemToCart(item)}
              >
                ADD
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-4xl mx-auto border-t border-dashed border-gray-400">
        <div className="py-1 px-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 mt-5">
            Categories
          </h2>
          {categories?.map((category, index) => {
            const isExpanded = index === expandedPanelIndex;
            return (
              <MenuCategory
                key={index}
                menuCategory={category}
                expanded={isExpanded}
                setExpandedPanelIndex={() =>
                  setExpandedPanelIndex(isExpanded ? null : index)
                }
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RestaurentMenu;
