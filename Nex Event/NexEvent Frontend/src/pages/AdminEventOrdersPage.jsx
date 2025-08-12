import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, Link } from 'react-router-dom';
import { fetchPendingOrdersForEvent, markOrderAsPaid } from '../lib/api';
import { LoaderCircle, AlertTriangle, ArrowLeft, CheckCircle } from 'lucide-react';

const AdminEventOrdersPage = () => {
  const { eventId } = useParams();
  const queryClient = useQueryClient();

  const { data: orders, isLoading, isError, error } = useQuery({
    queryKey: ['pendingOrders', eventId],
    queryFn: () => fetchPendingOrdersForEvent(eventId),
    enabled: !!eventId,
  });

  const mutation = useMutation({
    mutationFn: markOrderAsPaid,
    onSuccess: () => {
      // After approving an order, refetch the list to see it disappear.
      queryClient.invalidateQueries({ queryKey: ['pendingOrders', eventId] });
    },
    onError: (error) => {
        alert(`Error: ${error.message}`);
    }
  });

  const handleApproveOrder = (orderId) => {
    mutation.mutate(orderId);
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link to={`/events/${eventId}`} className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Event Page
      </Link>
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-8">Approve Pending Orders</h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md">
        {isLoading && <div className="p-6 text-center"><LoaderCircle className="w-8 h-8 mx-auto animate-spin text-indigo-600" /></div>}
        {isError && <div className="p-6 text-red-500"><AlertTriangle className="inline w-5 h-5 mr-2"/>{error.message}</div>}
        {orders && (
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {orders.length === 0 ? (
              <li className="p-6 text-center text-gray-500 dark:text-gray-400">There are no pending orders for this event.</li>
            ) : (
              orders.map(order => (
                <li key={order.orderId} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{order.customerName}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{order.customerEmail}</p>
                    <p className="text-sm font-mono text-gray-400 mt-1">ID: {order.orderId.substring(0,8)}...</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold">${parseFloat(order.totalAmount).toFixed(2)}</span>
                    <button
                      onClick={() => handleApproveOrder(order.orderId)}
                      disabled={mutation.isPending && mutation.variables === order.orderId}
                      className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:bg-green-400"
                    >
                      <CheckCircle className="w-5 h-5"/>
                      Approve
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AdminEventOrdersPage;