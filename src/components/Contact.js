import { useContext } from "react";
import { useContext } from "react";
import userContext from "../utils/userContext";

const Contact = () => {
  const userInfo = useContext(userContext);
  return (
    <div className="grow min-h-0 max-h-[calc(100vh-9rem)] overflow-y-auto overflow-x-hidden p-8 m-0">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        Contact Us Page
      </h1>
      <p className="text-lg text-gray-600 text-center leading-relaxed">
        Contact user: {userInfo?.name}, email: {userInfo?.email}
      </p>
    </div>
  );
};

export default Contact;
