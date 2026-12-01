import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AIChat.css";
import { getImageUrl } from "../utils/imageHelper";

const API_URL = process.env.REACT_APP_API_URL;
const SERVER_URL = API_URL.replace(/\/api\/?$/, "");

const AIChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Hi! Welcome to Eiser. How can I help you with your shopping today?",
            products: []
        }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);


    const handleSend = async (e) => {
        e.preventDefault();

        if (!input.trim() || loading) return;

        const userMessage = input.trim();

        setMessages((prev) => [
            ...prev,
            { role: "user", content: userMessage }
        ]);

        setInput("");
        setLoading(true);

        try {
            const response = await axios.post(`${API_URL}/AI/chat`, {
                message: userMessage
            });

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: response.data.message,
                    products: response.data.products || []
                }
            ]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: "Sorry, I couldn't connect to the AI assistant. Please try again.",
                    products: []
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ai-chat-widget">
            {!isOpen && (
                <button
                    className="ai-chat-toggle"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open AI shopping assistant"
                >
                    <i className="ti-comment"></i>
                    <span>Ask AI</span>
                </button>
            )}

            {isOpen && (
                <div className="ai-chat-window">
                    <div className="ai-chat-header">
                        <div>
                            <h5>Eiser AI Assistant</h5>
                            <small>Shopping assistant</small>
                        </div>

                        <button
                            className="ai-chat-close"
                            onClick={() => setIsOpen(false)}
                        >
                            &times;
                        </button>
                    </div>

                    <div className="ai-chat-messages">
                        {messages.map((message, index) => (
                            <div key={index}>
                                <div className={`ai-chat-message ${message.role}`}>
                                    {message.content}
                                </div>

                                {message.products?.length > 0 && (
                                    <div className="ai-chat-products">
                                        {message.products.map((product) => (
                                            <div
                                                className="ai-chat-product-card"
                                                key={product.id}
                                            >
                                                {product.imageUrl && (
                                                    <img
                                                        src={getImageUrl(product.imageUrl)}
                                                        alt={product.name}
                                                    />
                                                )}

                                                <div className="ai-chat-product-info">
                                                    <h6>{product.name}</h6>

                                                    <p className="ai-chat-product-price">
                                                        ${Number(product.price).toFixed(2)}
                                                    </p>

                                                    <small>
                                                        {product.stockQuantity > 0
                                                            ? "In Stock"
                                                            : "Out of Stock"}
                                                    </small>

                                                    <Link
                                                         to={`/product-details/${product.id}`}
                                                        className="ai-chat-view-product"
                                                    >
                                                        View Product
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {loading && (
                            <div className="ai-chat-message assistant">
                                Thinking...
                            </div>
                        )}
                    </div>

                    <form className="ai-chat-form" onSubmit={handleSend}>
                        <input
                            type="text"
                            placeholder="Ask about products..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={loading}
                        />

                        <button type="submit" disabled={loading || !input.trim()}>
                            <i className="ti-arrow-right"></i>
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AIChat;
