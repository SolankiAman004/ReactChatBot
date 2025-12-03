import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur-sm flex justify-center items-center z-50">
      {/* Loader animation */}
      <div className="relative h-4 aspect-[4/1] bg-black/5 rounded-full p-2 loader">
      </div>
    </div>
  );
};

export default Loader;
