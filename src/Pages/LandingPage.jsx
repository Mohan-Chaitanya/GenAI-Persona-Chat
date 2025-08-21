import { Link } from "react-router-dom";
import hitesh from "../assets/images/hitesh.jpg";
import piyush from "../assets/images/piyush.jpg";

const Landing = ({ handlePersona }) => {
  return (
    <>
      <h1 className="text-5xl font-bold text-slate-900 mb-12 tracking-tight">
        Chat with your mentor
      </h1>
      {/* Avatars */}
      <div className="flex space-x-16">
        <Link
          className="flex flex-col items-center cursor-pointer"
          to={"/chat"}
          onClick={() => handlePersona("hitesh")}
        >
          <img
            src={hitesh}
            alt="hitesh"
            className="w-32 h-32 rounded-2xl border-4  border-gray-200 shadow-xl transition-transform ease-in-out hover:scale-105 hover:shadow-2xl"
          />
          <span className="mt-4 text-lg text-gray-600 font-medium">Hitesh</span>
        </Link>

        {/* Avatar 2 */}
        <Link
          className="flex flex-col items-center cursor-pointer"
          to={"/chat"}
          onClick={() => handlePersona("piyush")}
        >
          <img
            src={piyush}
            alt="piyush"
            className="w-32 h-32 rounded-2xl border-4 border-gray-200 shadow-xl ease-in-out hover:scale-105 hover:shadow-2xl"
          />
          <span className="mt-4 text-lg text-gray-600 font-medium">Piyush</span>
        </Link>
      </div>
    </>
  );
};

export default Landing;
