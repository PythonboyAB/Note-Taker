import React from "react";

const Card = ({ title, note }) => {
  return (
    // <div className="max-w-96 min-w-96 max-h-xl h-32 px-4 py-2 rounded-xl bg-gray-600 flex relative shadow-2xl mt-8 border border-rose-400 ">
    //   {/* left div */}
    //   <div className="text-white">
    //     <h1 className="text-2xl">{title}</h1>
    //     <p>{note}</p>
    //   </div>
    //   {/* // right div */}
    //   <div className="flex absolute bottom-2 right-5 gap-2 text-white">
    //     <button className="bg-yellow-500 rounded-lg px-4 py-s font-semibold">
    //       Edit
    //     </button>
    //     <button className="bg-red-500 rounded-lg px-4 py-s font-semibold">
    //       Delete
    //     </button>
    //   </div>
    // </div>
    <div className="w-80 p-4 rounded-xl bg-gray-600 shadow-xl border-2 border-rose-400 flex flex-col justify-between mt-8">
      <div className="text-white">
        <h1 className="text-xl font-bold">{title}</h1>
        <p className="text-sm mt-1">{note}</p>
      </div>

      <div className="flex justify-end gap-2 mt-4">
        <button className="bg-yellow-500 rounded-lg px-4 py-2 text-white font-semibold">
          Edit
        </button>
        <button className="bg-red-500 rounded-lg px-4 py-2 text-white font-semibold">
          Delete
        </button>
      </div>
    </div>
  );
};

export default Card;
