import { useState } from "react";
import { BsDiscord } from "react-icons/bs";
import { FaLinkedin, FaSquareXTwitter, FaYoutube } from "react-icons/fa6";
import Markdown from "react-markdown";

const ChatPage = ({ persona }) => {
  const [userInput, setUserInput] = useState("");
  const [chatData, setChatData] = useState([]);

  const sendPrompt = async (req) => {
    setUserInput("");
    const response = await fetch("http://localhost:3000/ask", {
      method: "POST",
      body: JSON.stringify({ prompt: req }),
      headers: { "Content-Type": "application/json" },
    });
    const data = await response.json();
    setChatData((chatData) => [
      ...chatData,
      { userQuery: req, response: data.content },
    ]);
    console.log("chatData", chatData);
  };

  return (
    <div className="flex h-screen w-full px-0 bg-gradient-to-br from-teal-100 via-white to-slate-50">
      {/* Left Side - Profile */}
      <div className="w-1/3 p-8 flex flex-col items-center justify-center space-y-6">
        <img
          src={persona.image}
          alt="Profile"
          className="rounded-3xl w-36 h-36 object-cover border-4 border-gray-400"
        />
        <div className="text-center">
          <h2 className="text-xl font-bold">{persona.name}</h2>
          <p className="text-gray-600">{persona.info}</p>
        </div>
        <div className="flex space-x-4">
          <a href={persona.youtube} target="_blank" rel="noopener noreferrer">
            <FaYoutube className="size-10" />
          </a>
          <a href={persona.linkdein} target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="size-10" />
          </a>
          <a href={persona.twitter} target="_blank" rel="noopener noreferrer">
            <FaSquareXTwitter className="size-10" />
          </a>
          <a href={persona.discord} target="_blank" rel="noopener noreferrer">
            <BsDiscord className="size-10" />
          </a>
        </div>
      </div>
      <div className="w-0.5 bg-gray-300"></div>
      {/* Right Side - Chat */}
      <div className="w-2/3 flex flex-col overflow-y-auto">
        {/* Chat messages */}
        {chatData.map((data) => (
          <div className="flex-1 p-6  space-y-4">
            <div className="flex justify-end">
              <div className="bg-blue-500 text-white p-3 rounded-lg max-w-xl">
                {data.userQuery}
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-gray-200 p-3 rounded-lg ">
                <Markdown>{data.response}</Markdown>
              </div>
            </div>
          </div>
        ))}

        {/* Chat input */}
        <div className="p-4 flex items-center ">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:border-teal-400"
            onChange={(e) => setUserInput(e.target.value)}
            value={userInput}
          />
          <button
            className="ml-4 bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
            onClick={() => sendPrompt(userInput)}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
