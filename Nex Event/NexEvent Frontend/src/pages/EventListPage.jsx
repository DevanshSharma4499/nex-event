import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { LoaderCircle, AlertTriangle } from "lucide-react";
import { searchEvents } from "../lib/api"; // Import the new search function
import EventCard from "../components/EventCard";
import HeroSection from "../components/HeroSection";

export default function EventListPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const {
    data: events,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["events", submittedQuery],
    queryFn: () => searchEvents(submittedQuery),
  });

  const handleSearch = () => {
    setSubmittedQuery(searchQuery);
  };

  return (
    <>
      {/* Pass the state and handlers down to the HeroSection */}
      <HeroSection
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
      />
      <div className="bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-10">
            {submittedQuery
              ? `Search Results for "${submittedQuery}"`
              : "Upcoming Events"}
          </h2>

          {isLoading && (
            <div className="flex justify-center items-center h-64">
              <LoaderCircle className="w-12 h-12 text-indigo-600 animate-spin" />
            </div>
          )}

          {isError && (
            <div
              className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md"
              role="alert"
            >
              <div className="flex">
                <div className="py-1">
                  <AlertTriangle className="h-6 w-6 text-red-500 mr-4" />
                </div>
                <div>
                  <p className="font-bold">Error Fetching Events</p>
                  <p className="text-sm">{error.message}</p>
                </div>
              </div>
            </div>
          )}

          {events && (
            <>
              {events.length === 0 && (
                <div className="text-center text-gray-500 dark:text-gray-400 py-16">
                  <h3 className="text-xl font-semibold">No Events Found</h3>
                  <p className="mt-2">
                    Try adjusting your search or check back later!
                  </p>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {events.map((event) => (
                  <EventCard key={event.eventId} event={event} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
