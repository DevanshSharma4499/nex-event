import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchAllUsers,
  updateUserRole,
  fetchAllEventsAsAdmin,
  updateEventStatusAsAdmin,
} from "../lib/api";
import {
  LoaderCircle,
  AlertTriangle,
  ShieldCheck,
  User,
  Briefcase,
  Users,
  Calendar,
} from "lucide-react";

// --- Sub-component for User Management ---
const UserManagement = () => {
  const queryClient = useQueryClient();
  const {
    data: users,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["allUsers"],
    queryFn: fetchAllUsers,
  });

  const mutation = useMutation({
    mutationFn: updateUserRole,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allUsers"] });
    },
  });

  const handleRoleChange = (userId, newRole) => {
    mutation.mutate({ userId, role: newRole });
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "ADMIN":
        return <ShieldCheck className="w-5 h-5 text-red-500" />;
      case "HOST":
        return <Briefcase className="w-5 h-5 text-blue-500" />;
      case "CUSTOMER":
        return <User className="w-5 h-5 text-green-500" />;
      default:
        return null;
    }
  };

  if (isLoading)
    return (
      <div className="p-6 text-center">
        <LoaderCircle className="w-8 h-8 mx-auto animate-spin text-indigo-600" />
      </div>
    );
  if (isError) return <div className="p-4 text-red-500">{error.message}</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700/50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
              User
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
              Role
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {users.map((user) => (
            <tr key={user.userId}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="font-medium text-gray-900 dark:text-white">
                  {user.firstName} {user.lastName}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {user.email}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  {getRoleIcon(user.role)}
                  <span className="text-sm font-medium">{user.role}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                {user.role !== "ADMIN" && (
                  <>
                    {user.role !== "HOST" && (
                      <button
                        onClick={() => handleRoleChange(user.userId, "HOST")}
                        className="text-indigo-600 hover:underline disabled:text-gray-400"
                        disabled={mutation.isPending}
                      >
                        Make Host
                      </button>
                    )}
                    {user.role !== "CUSTOMER" && (
                      <button
                        onClick={() =>
                          handleRoleChange(user.userId, "CUSTOMER")
                        }
                        className="text-indigo-600 hover:underline disabled:text-gray-400"
                        disabled={mutation.isPending}
                      >
                        Make Customer
                      </button>
                    )}
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// --- Sub-component for Event Management ---
const EventManagement = () => {
  const queryClient = useQueryClient();
  const {
    data: events,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["allEventsAdmin"],
    queryFn: fetchAllEventsAsAdmin,
  });

  const mutation = useMutation({
    mutationFn: updateEventStatusAsAdmin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allEventsAdmin"] });
    },
  });

  const handleStatusChange = (eventId, newStatus) => {
    if (
      window.confirm(
        `Are you sure you want to change this event's status to ${newStatus}?`
      )
    ) {
      mutation.mutate({ eventId, status: newStatus });
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "UPCOMING":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      case "ACTIVE":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "COMPLETED":
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
      case "CANCELLED":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  if (isLoading)
    return (
      <div className="p-6 text-center">
        <LoaderCircle className="w-8 h-8 mx-auto animate-spin text-indigo-600" />
      </div>
    );
  if (isError) return <div className="p-4 text-red-500">{error.message}</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700/50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
              Event
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
              Host
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {events.map((event) => (
            <tr key={event.eventId}>
              <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-white">
                {event.eventName}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                {event.hostUsername}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span
                  className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(
                    event.status
                  )}`}
                >
                  {event.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                {event.status !== "CANCELLED" && (
                  <button
                    onClick={() =>
                      handleStatusChange(event.eventId, "CANCELLED")
                    }
                    className="text-red-600 hover:underline disabled:text-gray-400"
                    disabled={mutation.isPending}
                  >
                    Cancel Event
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// --- Main AdminDashboardPage Component ---
const AdminDashboardPage = () => {
  const [activeTab, setActiveTab] = useState("users");

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-8">
        Admin Dashboard
      </h1>

      <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            onClick={() => setActiveTab("users")}
            className={`${
              activeTab === "users"
                ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            } flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
          >
            <Users className="w-5 h-5" /> User Management
          </button>
          <button
            onClick={() => setActiveTab("events")}
            className={`${
              activeTab === "events"
                ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            } flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
          >
            <Calendar className="w-5 h-5" /> Event Management
          </button>
        </nav>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold">
            {activeTab === "users" ? "User Management" : "Event Management"}
          </h2>
        </div>
        {activeTab === "users" && <UserManagement />}
        {activeTab === "events" && <EventManagement />}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
