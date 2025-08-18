"use client";

import React from "react";
import { useState } from "react";

const HOST = "http://localhost:8080";

export default function Home() {
  const [formData, setFormData] = useState({
    topic: "",
    table: "",
    key: "",
  });
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [errors, setErrors] = useState({
    topic: "",
    table: "",
    key: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    const confirmSubmit = window.confirm("Are you sure you want to submit?");
    if (!confirmSubmit) return;
    console.log(formData);
    const newErrors = {
      topic: formData.topic ? "" : "Topic is required.",
      table: formData.table ? "" : "Table is required.",
      key: formData.key ? "" : "Key is required.",
    };

    setErrors(newErrors);

    // If any error message is present, do not proceed
    if (newErrors.topic || newErrors.table || newErrors.key) {
      setNotification({
        type: "error",
        message: "Please correct the highlighted fields.",
      });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    console.log(formData);

    try {
      const response = await fetch(HOST + "/api/process-topic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventsTopic: formData.topic,
          tableName: formData.table,
          uniqueKeys: formData.key,
        }),
      });

      if (response.ok) {
        setErrors({ topic: "", table: "", key: "" }); // clear errors
        alert("Submitted successfully!");
      } else {
        let errorData = null;
        try {
          errorData = await response.json();
        } catch (jsonError) {
          // response was not JSON
          errorData = { message: await response.text() };
        }

        const errorMessage = errorData?.message || "Unknown error occurred";

        alert(`Submission failed! 
          \nError code: [${response.status}] 
          \nError message: ${errorMessage}`);
      }
    } catch (error) {
      console.error(error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : JSON.stringify(error);
      alert(`Error occurred while submitting: ${errorMessage}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-800 p-4">
      <div className="relative group">
        <div
          className="absolute -inset-1 
                        bg-gradient-to-b from-untitle-green-hover to-untitle-cyan 
                        rounded-lg 
                        mt-4 
                        blur-xl 
                        opacity-75 
                        group-hover:opacity-100 
                        transition 
                        group-hover:duration-200 
                        duration-1000
                        animate-tilt"
        ></div>
        <div className="relative bg-white shadow-md rounded-lg p-8 w-full min-w-2xl w-3xl">
          <div className="flex justify-center mb-6">
            <img src="/top.png" alt="Logo" width="200" />
          </div>
          <div className="flex justify-center mb-20">
            <h1 className="text-4xl font-extrabold text-center text-untitle-text">
                My Simple UI
            </h1>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">
                Topic
              </label>
              <input
                type="text"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                placeholder="Enter event topic"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-400"
              />
              {errors.topic && (
                <p className="text-red-500 text-sm mt-1">{errors.topic}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Name
              </label>
              <input
                type="text"
                name="table"
                value={formData.table}
                onChange={handleChange}
                placeholder="Enter table name"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-400"
              />
              {errors.table && (
                <p className="text-red-500 text-sm mt-1">{errors.table}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Key
              </label>
              <input
                type="text"
                name="key"
                value={formData.key}
                onChange={handleChange}
                placeholder="Enter unique key"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-400"
              />
              {errors.key && (
                <p className="text-red-500 text-sm mt-1">{errors.key}</p>
              )}
            </div>
            <div className="gap-8 items-start justify-center">
              <button
                onClick={handleSubmit}
                className="w-full mt-4 bg-untitle-green text-white py-2 font-semibold rounded hover:bg-untitle-blue transition relative group-hover:text-gray-100 transition duration-200"
              >
                SUBMIT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
