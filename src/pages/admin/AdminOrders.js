
import React, { useEffect, useState } from "react";
import {
    getAllOrders,
    updateOrderStatus
} from "../../services/adminOrderService";

import "./AdminOrders.css";

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    const statuses = [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled"
    ];

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const data = await getAllOrders();
            setOrders(data);
        } catch (error) {
            console.error("Error fetching orders:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            setUpdatingId(orderId);

            await updateOrderStatus(orderId, newStatus);

            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order.id === orderId
                        ? { ...order, orderStatus: newStatus }
                        : order
                )
            );

        } catch (error) {
            console.error("Error updating order status:", error);
            alert(
                error.response?.data?.message ||
                "Failed to update order status."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    if (loading) {
        return <p>Loading orders...</p>;
    }

    return (
        <div className="admin-orders">
            <div className="admin-orders-header">
                <h2>Manage Orders</h2>
                <p>Total Orders: {orders.length}</p>
            </div>

            {orders.length === 0 ? (
                <p className="no-orders">No orders found.</p>
            ) : (
                <div className="admin-orders-table-wrapper">
                    <table className="admin-orders-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Email</th>
                                <th>Total Amount</th>
                                <th>Order Date</th>
                                <th>Status</th>
                                <th>Update Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order) => (
                                <tr key={order.id}>
                                    <td>#{order.id}</td>
                                    <td>{order.customerName}</td>
                                    <td>{order.email}</td>
                                    <td>
                                        ${Number(order.totalAmount).toFixed(2)}
                                    </td>
                                    <td>
                                        {new Date(order.orderDate).toLocaleDateString()}
                                    </td>
                                    <td>
                                        <span className={`order-status ${order.orderStatus?.toLowerCase()}`}>
                                            {order.orderStatus}
                                        </span>
                                    </td>
                                    <td>
                                        <select
                                            value={order.orderStatus}
                                            disabled={updatingId === order.id}
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    order.id,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            {statuses.map((status) => (
                                                <option
                                                    key={status}
                                                    value={status}
                                                >
                                                    {status}
                                                </option>
                                            ))}
                                        </select>

                                        {updatingId === order.id && (
                                            <small> Updating...</small>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;