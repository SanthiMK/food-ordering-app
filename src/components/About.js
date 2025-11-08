import User from "./User";
import React from "react";
import userContext from "../utils/userContext";

class About extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    console.log("About Component Did Mount");
  }

  render() {
    return (
      <div className="max-w-4xl mx-auto p-8 bg-white">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          About Us Page
        </h1>
        <p className="text-lg text-gray-600 mb-8 text-center leading-relaxed">
          This page is about react learning series
        </p>
        <div className="flex justify-center">
          <userContext.Consumer>
            {(userInfo) => (
              <User
                name={userInfo?.user.name}
                role={userInfo?.user.role}
                location={userInfo?.user.location}
                email={userInfo?.user.email}
              />
            )}
          </userContext.Consumer>
        </div>
      </div>
    );
  }
}

export default About;
