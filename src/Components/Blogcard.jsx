import React, { cacheSignal, useEffect } from "react";

const Blogcard = ({data}) => {
 console.log(data);
 

  return (
    <div className="max-w-sm overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <img
        src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800"
        alt="Blog"
        className="h-52 w-full object-cover"
      />

      <div className="p-5">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
          Technology
        </span>

        <h2 className="mt-3 text-xl font-bold text-gray-800">
          The Future of Web Development in 2026
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Explore the latest trends, frameworks, and tools shaping the future of
          web development.
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/100"
              alt="Author"
              className="h-10 w-10 rounded-full"
            />
            <div>
              <h4 className="text-sm font-semibold">Mayank</h4>
              <p className="text-xs text-gray-500">May 23, 2026</p>
            </div>
          </div>

          <button className="rounded-lg bg-black px-4 py-2 text-sm text-white transition hover:bg-gray-800">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blogcard;
