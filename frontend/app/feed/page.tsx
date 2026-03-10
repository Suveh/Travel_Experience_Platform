"use client";

import { useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import Link from "next/link";

interface Listing {
  _id: string;
  title: string;
  location: string;
  imageUrl: string;
  description: string;
  price: number;
}
export default function Feed() {

  const [listings, setListings] = useState<Listing[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    

    API.get("/listings").then(res => {
      setListings(res.data);
    });

  }, []);

  const deleteListing = async (id: string) => {

    await API.delete(`/listings/${id}`);

    setListings(listings.filter((item: Listing) => item._id !== id));

  };

  return (

    <div>

      <Navbar />

      {/* SEARCH BAR */}

      <div className="p-6">

        <input
          type="text"
          placeholder="Search experiences..."
          className="border p-2 w-full rounded mb-6"
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* LISTINGS GRID */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">

        {listings
          .filter((item: Listing) =>
            item.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((item: Listing) => (

            <Link key={item._id} href={`/listing/${item._id}`}>

              <div className="bg-white rounded-lg shadow hover:shadow-xl hover:scale-[1.02] transition duration-200 overflow-hidden cursor-pointer">

                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-48 w-full object-cover"
                />

                <div className="p-4">

                  <h3 className="font-bold text-lg">
                    {item.title}
                  </h3>

                  <p className="text-gray-600">
                    📍 {item.location}
                  </p>

                  <p className="text-sm mt-2 line-clamp-2">
                    {item.description}
                  </p>

                  <p className="mt-2 font-semibold text-blue-600">
                    ${item.price}
                  </p>

                  <button
                    className="mt-3 text-red-600 text-sm hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      deleteListing(item._id);
                    }}
                  >
                    Delete
                  </button>

                </div>

              </div>

            </Link>

        ))}

      </div>

    </div>

  );
}