"use client";

import { useState } from "react";
import API from "../../services/api";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";

export default function Create(){

  const router = useRouter();

  const [title,setTitle] = useState("");
  const [location,setLocation] = useState("");
  const [imageUrl,setImageUrl] = useState("");
  const [description,setDescription] = useState("");
  const [price,setPrice] = useState("");

  const handleCreate = async ()=>{

    await API.post("/listings",{
      title,
      location,
      imageUrl,
      description,
      price
    });

    router.push("/feed");
  };

  return(

    <div>

      <Navbar/>

      <div className="flex justify-center mt-10">

        <div className="bg-white p-8 shadow rounded w-96">

          <h2 className="text-xl font-bold mb-4">
            Create Travel Experience
          </h2>

          <input
            placeholder="Title"
            className="border p-2 w-full mb-3"
            onChange={(e)=>setTitle(e.target.value)}
          />

          <input
            placeholder="Location"
            className="border p-2 w-full mb-3"
            onChange={(e)=>setLocation(e.target.value)}
          />

          <input
            placeholder="Image URL"
            className="border p-2 w-full mb-3"
            onChange={(e)=>setImageUrl(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="border p-2 w-full mb-3"
            onChange={(e)=>setDescription(e.target.value)}
          />

          <input
            placeholder="Price"
            className="border p-2 w-full mb-3"
            onChange={(e)=>setPrice(e.target.value)}
          />

          <button
            className="bg-blue-600 text-white w-full p-2 rounded"
            onClick={handleCreate}
          >
            Publish Experience
          </button>

        </div>

      </div>

    </div>

  );
}