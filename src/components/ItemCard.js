import { useDispatch } from "react-redux";
import { MENU_ITEM_IMAGE } from "../utils/constants";
import { addItem } from "../store/cartSlice";

const ItemCard = (props) => {
  const { items } = props;
  const dispatch = useDispatch();

  const handleAddItemToCart = (item) => {
    dispatch(addItem(item));
  };

  return (
    <div data-testid="food-item">
      {items?.map((itemCard) => (
        <div
          key={itemCard?.card?.info?.id}
          className="flex justify-between items-center py-5 border-b border-gray-100"
        >
          <div className="flex items-center gap-4">
            <img
              className="w-24 h-20 object-cover rounded-md"
              alt="Menu Item"
              src={MENU_ITEM_IMAGE + itemCard?.card?.info?.imageId + ".jpg"}
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                {itemCard?.card?.info?.name}
              </h3>
              <p className="text-base font-mono text-gray-600">
                {itemCard?.card?.info?.description}
              </p>
              <p className="text-base font-medium text-green-600">
                Rs.{" "}
                {itemCard?.card?.info?.price / 100 ||
                  itemCard?.card?.info?.defaultPrice / 100}
              </p>
            </div>
          </div>
          <button
            className="py-2 px-6 border border-black rounded-md bg-white hover:bg-gray-50 transition-colors duration-200 font-medium"
            onClick={() => handleAddItemToCart(itemCard)}
          >
            ADD
          </button>
        </div>
      ))}
    </div>
  );
};

export default ItemCard;
