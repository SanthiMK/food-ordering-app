import React from "react";

class User extends React.Component {
  constructor(props) {
    //https://namastedev.com/blog/why-we-write-superprops-in-react-class-based-component-2/
    super(props);
    this.state = { user: {} }; // State can be used to manage data within the component
  }

  async componentDidMount() {
    this.timer = setInterval(() => {}, 1000);
    // This is the place for making API calls
    const response = await fetch("https://api.github.com/users/akshaymarch7");
    const data = await response.json();
    this.setState({ user: data });
  }

  componentDidUpdate(prevProps, prevState) {
    // this method wil call after every update of state or props
    if (prevState.user !== this.state.user) {
      // Perform some action when the user state changes like call API or log
    }
  }

  componentWillUnmount() {
    // Cleanup/destroy activities can be performed here
    clearInterval(this.timer);
  }

  render() {
    const { role, email, name, location } = this.props;
    const { user } = this.state;
    return (
      <div className="flex flex-col items-start p-6 border border-gray-300 rounded-lg max-w-sm mx-auto bg-gray-50 shadow-sm hover:shadow-md transition-shadow duration-200">
        <img
          src={user.avatar_url}
          alt="User Avatar"
          className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-gray-200"
        />
        <h3 className="text-xl font-bold text-gray-800 mb-2">{name}</h3>
        <h4 className="text-lg font-semibold text-blue-600 mb-2">{role}</h4>
        <p className="text-gray-600 mb-1 flex items-center">
          <span className="mr-2">📍</span>
          {location}
        </p>
        <p className="text-gray-600 flex items-center">
          <span className="mr-2">✉️</span>
          {email}
        </p>
      </div>
    );
  }
}

export default User;
