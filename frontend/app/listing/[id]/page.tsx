"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import API from "../../../services/api";
import Navbar from "../../../components/Navbar";

export default function ListingDetail() {

  const { id } = useParams();

  const [listing,setListing] = useState<any>(null);

  useEffect(()=>{

    API.get(`/listings/${id}`).then(res=>{
      setListing(res.data);
    });

  },[id]);

  if(!listing) return <p className="p-6">Loading...</p>;

  return(

    <div>

      <Navbar/>

      <div className="max-w-4xl mx-auto p-6">

        <img
          src={listing.imageUrl}
          alt={listing.title}
          className="w-full h-96 object-cover rounded-lg shadow"
        />

        <h1 className="text-3xl font-bold mt-6">
          {listing.title}
        </h1>

        <p className="text-gray-600 mt-2">
          📍 {listing.location}
        </p>

        <p className="mt-4 text-lg">
          {listing.description}
        </p>

        <p className="mt-4 text-xl font-semibold text-blue-600">
          ${listing.price}
        </p>

        <p className="mt-4 text-sm text-gray-500">
          Posted by: {listing.createdBy?.name || "User"}
        </p>

      </div>

    </div>
  );
}