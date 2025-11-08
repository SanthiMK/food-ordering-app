import { useRouteError } from "react-router";

const NotFoundPage = () => {
  const err = useRouteError();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-red-500 mb-4">
            {err.status || "404"}
          </h1>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Oops!</h2>
          <p className="text-xl text-gray-600 mb-6">Something went wrong</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Error Details:
          </h3>
          <div className="space-y-2 text-left">
            <p className="text-gray-700">
              <span className="font-medium text-red-600">Status:</span>{" "}
              {err.status} - {err.statusText}
            </p>
            {err.error?.message && (
              <p className="text-gray-700">
                <span className="font-medium text-red-600">Message:</span>{" "}
                {err.error.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => window.history.back()}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Go Back
          </button>
          <button
            onClick={() => (window.location.href = "/")}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
