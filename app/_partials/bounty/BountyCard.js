import { Coins } from 'lucide-react';
const BountyCard = ({ title, due, status, lang, color, description, username, price }) => {
    return (
      <div className="bg-[#18181b] p-4 rounded-lg mb-4 hover:bg-[#222226]">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <div className="flex items-center mt-2">
          <span className="text-sm text-gray-400">{due}</span>
          <span className="ml-2 bg-[#2A712F] text-white text-xs px-2 py-1 rounded-full">
            {status}
          </span>
          <span className={"ml-2 bg-[#3c5bb1] text-white text-xs px-2 py-1 rounded-full"}>
            {lang}
          </span>
        </div>
        <p className="text-sm text-gray-400 mt-2 font-bold">{description}</p>
        <div className="flex justify-between items-center mt-2">
          <p className="text-sm text-gray-400">@{username}</p>
          <p className="text-green-500 text-2xl font-bold">{price}coin</p>
        </div>
      </div>
    );
  };
  
  export default BountyCard;
  