"use client";
import { useState, SubmitEvent } from "react";
import { createUserSchema } from "@peer-class/utils";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    const parsedData = createUserSchema.safeParse({
      name,
      email,
      password,
    });
    if (!parsedData.success) {
      setError(
        parsedData.error.issues.map((issue) => issue.message).join(", "),
      );
      return;
    }
    setError("");
    const response = await fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parsedData.data),
    });
    const data = await response.json();
    console.log(data);
  };

  return (
    <div className="">
      {error && <div className="text-red-500">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          className="border border-gray-400 p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Email"
          className="border border-gray-400 p-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          placeholder="Password"
          className="border border-gray-400 p-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="bg-blue-500 text-white p-2">
          Submit
        </button>
      </form>
    </div>
  );
}
