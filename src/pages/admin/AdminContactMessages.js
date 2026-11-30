import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AdminContactMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    const API_URL = process.env.REACT_APP_API_URL;

    const fetchMessages = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(`${API_URL}/Contact/admin`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setMessages(response.data);
        } catch (error) {
            console.error("Error fetching contact messages:", error);
            toast.error("Failed to load contact messages.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    return (
        <div className="container-fluid">
            <h2 className="mb-4">Contact Messages</h2>

            {loading ? (
                <div className="text-center py-4">
                    <p>Loading messages...</p>
                </div>
            ) : messages.length === 0 ? (
                <div className="alert alert-info">
                    No contact messages found.
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-bordered table-hover">
                        <thead className="thead-light">
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Subject</th>
                                <th>Message</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {messages.map((message, index) => (
                                <tr key={message.id}>
                                    <td>{index + 1}</td>
                                    <td>{message.name}</td>
                                    <td>
                                        <a href={`mailto:${message.email}`}>
                                            {message.email}
                                        </a>
                                    </td>
                                    <td>{message.subject}</td>
                                    <td style={{ minWidth: "250px" }}>
                                        {message.message}
                                    </td>
                                    <td>
                                        {new Date(message.createdAt).toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric"
                                            }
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

export default AdminContactMessages;
