import React, { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  fetchEventById,
  fetchTicketTypesForEvent,
  createOrder, // This is our original order creation function
  fetchEventImages,
  fetchReviewsForEvent,
  createReview,
} from "../lib/api";
import { useAuth } from "../contexts/AuthContext";
import {
  LoaderCircle,
  AlertTriangle,
  MapPin,
  Calendar,
  Clock,
  Plus,
  Minus,
  ArrowLeft,
  Star,
  UserCircle,
} from "lucide-react";

// --- Sub-component for Ticket Selection (Reverted to original logic) ---
const TicketSelection = ({ eventId }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [ticketQuantities, setTicketQuantities] = useState({});

  const {
    data: ticketTypes,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["ticketTypes", eventId],
    queryFn: () => fetchTicketTypesForEvent(eventId),
  });

  const orderMutation = useMutation({
    mutationFn: createOrder,
    onSuccess: (data) => {
      alert(
        `Order created successfully! Order ID: ${data.orderId}. An admin will approve it shortly.`
      );
    },
    onError: (error) => {
      alert(`Error creating order: ${error.message}`);
    },
  });

  const handleQuantityChange = (ticketTypeId, amount) => {
    setTicketQuantities((prev) => ({
      ...prev,
      [ticketTypeId]: Math.max(0, (prev[ticketTypeId] || 0) + amount),
    }));
  };

  const totalAmount = useMemo(() => {
    if (!ticketTypes) return 0;
    return ticketTypes.reduce((total, type) => {
      const quantity = ticketQuantities[type.ticketTypeId] || 0;
      return total + quantity * parseFloat(type.price);
    }, 0);
  }, [ticketQuantities, ticketTypes]);

  const handleSubmitOrder = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    const lineItems = Object.entries(ticketQuantities)
      .filter(([, quantity]) => quantity > 0)
      .map(([ticketTypeId, quantity]) => ({ ticketTypeId, quantity }));

    if (lineItems.length === 0) {
      alert("Please select at least one ticket.");
      return;
    }

    orderMutation.mutate({ eventId, lineItems });
  };

  if (isLoading)
    return (
      <div className="flex justify-center py-8">
        <LoaderCircle className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  if (isError)
    return (
      <p className="text-red-500 text-center py-8">
        Could not load tickets for this event.
      </p>
    );
  if (!ticketTypes || ticketTypes.length === 0)
    return (
      <p className="text-gray-500 dark:text-gray-400 text-center py-8">
        No tickets are available for this event yet.
      </p>
    );

  return (
    <section
      id="tickets"
      className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Get Your Tickets
      </h2>
      <div className="space-y-4">
        {ticketTypes.map((type) => (
          <div
            key={type.ticketTypeId}
            className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4"
          >
            <div className="flex-grow">
              <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                {type.name}
              </h4>
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold">
                ${parseFloat(type.price).toFixed(2)}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {type.description}
              </p>
            </div>
            <div className="flex items-center space-x-3 flex-shrink-0">
              <button
                onClick={() => handleQuantityChange(type.ticketTypeId, -1)}
                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-bold text-lg">
                {ticketQuantities[type.ticketTypeId] || 0}
              </span>
              <button
                onClick={() => handleQuantityChange(type.ticketTypeId, 1)}
                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {totalAmount > 0 && (
        <div className="mt-6 p-4 bg-indigo-50 dark:bg-gray-800 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-4 shadow-inner">
          <span className="font-bold text-xl text-gray-900 dark:text-white">
            Total: ${totalAmount.toFixed(2)}
          </span>
          <button
            onClick={handleSubmitOrder}
            disabled={orderMutation.isPending}
            className="w-full sm:w-auto bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-indigo-400"
          >
            {orderMutation.isPending ? "Processing..." : "Checkout"}
          </button>
        </div>
      )}
    </section>
  );
};

// --- Sub-component for Reviews Section ---
const ReviewsSection = ({ eventId }) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [rating, setRating] = React.useState(0);
  const [hoverRating, setHoverRating] = React.useState(0);
  const [comment, setComment] = React.useState("");

  const { data: reviews, isLoading: isLoadingReviews } = useQuery({
    queryKey: ["reviews", eventId],
    queryFn: () => fetchReviewsForEvent(eventId),
  });

  const mutation = useMutation({
    mutationFn: createReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews", eventId] });
      setComment("");
      setRating(0);
    },
  });

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (rating === 0 || !comment) {
      alert("Please provide a rating and a comment.");
      return;
    }
    mutation.mutate({ eventId, reviewData: { rating, comment } });
  };

  return (
    <section
      id="reviews"
      className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Reviews
      </h2>
      {user?.role === "CUSTOMER" && (
        <form
          onSubmit={handleSubmitReview}
          className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg mb-8 border dark:border-gray-700"
        >
          <h3 className="text-lg font-semibold mb-4">Leave a Review</h3>
          <div className="flex items-center mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-6 h-6 cursor-pointer transition-colors ${
                  (hoverRating || rating) >= star
                    ? "text-yellow-400"
                    : "text-gray-300 dark:text-gray-600"
                }`}
                fill="currentColor"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
              />
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts..."
            className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            rows="3"
            required
          />
          {mutation.isError && (
            <p className="text-red-500 text-sm mt-2">
              {mutation.error.message}
            </p>
          )}
          <button
            type="submit"
            disabled={mutation.isPending}
            className="mt-4 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400"
          >
            {mutation.isPending ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      )}
      <div className="space-y-6">
        {isLoadingReviews && <LoaderCircle className="animate-spin" />}
        {reviews && reviews.length === 0 && (
          <p className="text-gray-500">No reviews yet.</p>
        )}
        {reviews &&
          reviews.map((review) => (
            <div key={review.reviewId} className="flex gap-4">
              <UserCircle className="w-10 h-10 text-gray-400 flex-shrink-0" />
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{review.customerUsername}</p>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                        fill="currentColor"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date(review.reviewDate).toLocaleDateString()}
                </p>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  {review.comment}
                </p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};

// --- Main EventDetailPage Component ---
export default function EventDetailPage() {
  const { eventId } = useParams();
  const { user } = useAuth();

  const {
    data: event,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["event", eventId],
    queryFn: () => fetchEventById(eventId),
    enabled: !!eventId,
  });

  const { data: images } = useQuery({
    queryKey: ["eventImages", eventId],
    queryFn: () => fetchEventImages(eventId),
    enabled: !!eventId,
  });

  const primaryImage = images && images.length > 0 ? images[0].imageUrl : null;

  const scrollToTickets = () => {
    document
      .getElementById("tickets")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoaderCircle className="w-16 h-16 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto p-8 text-center">
        <div
          className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md inline-block"
          role="alert"
        >
          <p className="font-bold">Error Loading Event</p>
          <p>{error.message}</p>
        </div>
      </div>
    );
  }

  if (!event) return null;

  const eventDate = new Date(event.eventDate);
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedTime = eventDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bg-white dark:bg-gray-900">
      <div className="relative h-[50vh] min-h-[300px] max-h-[500px] bg-gray-800">
        {primaryImage ? (
          <img
            src={primaryImage}
            alt={event.eventName}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gray-300 dark:bg-gray-700"></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12 text-white relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
            {event.eventName}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-lg drop-shadow-md">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              <span>
                {event.city}, {event.state}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {user?.role === "ADMIN" && (
          <div className="mb-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 rounded-r-lg">
            <h3 className="font-bold text-yellow-800 dark:text-yellow-200">
              Admin Actions
            </h3>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
              You are viewing this event as an administrator.
            </p>
            <Link
              to={`/admin/events/${eventId}/orders`}
              className="mt-2 inline-block font-semibold text-indigo-600 hover:underline"
            >
              View & Approve Pending Orders &rarr;
            </Link>
          </div>
        )}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all events
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <section>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                About This Event
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {event.description}
              </p>
            </section>
            <TicketSelection eventId={eventId} eventName={event.eventName} />
            <ReviewsSection eventId={eventId} />
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Date & Time
              </h3>
              <div className="space-y-3 text-gray-700 dark:text-gray-200">
                <div className="flex items-start">
                  <Calendar className="w-5 h-5 mr-3 mt-1 text-indigo-500 flex-shrink-0" />
                  <span>{formattedDate}</span>
                </div>
                <div className="flex items-start">
                  <Clock className="w-5 h-5 mr-3 mt-1 text-indigo-500 flex-shrink-0" />
                  <span>{formattedTime}</span>
                </div>
              </div>
              <button
                onClick={scrollToTickets}
                className="mt-6 w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Get Tickets
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
