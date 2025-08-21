"use client";

import React from "react";

const HOST = "http://localhost:8080";

export default function Home() {
  return (
    <div className="">
      <div className="bg-untitle-red text-white p-4">
        This is custom red background
      </div>
      <div className="bg-untitle-pink p-4">This is custom pink background</div>

      <div className="group p-6 border rounded-lg cursor-pointer">
        <h2 className="text-gray-800 group-hover:text-indigo-600">Hover me!</h2>
        <p className="text-gray-500 group-hover:text-indigo-400">
          I change color when the parent box is hovered.
        </p>
      </div>
    </div>
  );
}
