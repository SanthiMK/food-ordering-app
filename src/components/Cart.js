import { useSelector, useDispatch } from "react-redux";
import { MENU_ITEM_IMAGE } from "../utils/constants";
import { clearCart, removeItem } from "../store/cartSlice";

const Cart = () => {

  //Subscribe to relevant slice of store. don't subscribe to full store as it create unnecessary re render which will impact performance. select only specific portion of the story.
  const cartList = useSelector((store) => store.cart.items);

  const dispatch = useDispatch();

  const handleRemoveItemFromCart = (item) => {
    dispatch(removeItem(item));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return cartList.length === 0 ? (
    <div className="text-center py-10">
      {" "}
      Your Cart is empty, add items to your cart
    </div>
  ) : (
    <div className="grow min-h-0 max-h-[calc(100vh-9rem)] overflow-y-auto overflow-x-hidden p-8 m-0">
      <div className="flex justify-between items-center py-5 border-b  gap-4">
        <h2 className="text-2xl font-bold mb-6">
          Your Cart - {cartList.length} items
        </h2>
        <button
          className="py-2 px-6 border border-black rounded-md bg-white hover:bg-gray-50 transition-colors duration-200 font-medium"
          onClick={handleClearCart}
        >
          Clear Cart
        </button>
      </div>
      {cartList.map((item, index) => (
        <div data-testid="cart-item"
          key={index}
          className="flex justify-between items-center py-5 border-b border-gray-100"
        >
          <div className="flex items-center gap-4">
            <img
              className="w-24 h-20 object-cover rounded-md"
              alt="Menu Item"
              src={MENU_ITEM_IMAGE + item?.card?.info?.imageId + ".jpg"}
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                {item?.card?.info?.name}
              </h3>
              <p className="text-base font-medium text-green-600">
                Rs. {item?.card?.info?.price / 100}
              </p>
            </div>
          </div>
          <button
            className="py-2 px-6 border border-black rounded-md bg-white hover:bg-gray-50 transition-colors duration-200 font-medium"
            onClick={() => handleRemoveItemFromCart(item)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
