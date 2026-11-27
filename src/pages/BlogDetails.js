
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const BlogDetails = () => {
    const { slug } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    const API_URL = process.env.REACT_APP_API_URL;
    const BASE_URL = API_URL.replace("/api", "");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await axios.get(`${API_URL}/Blogs/${slug}`);
                setBlog(response.data);
            } catch (error) {
                console.error("Error fetching blog:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [slug, API_URL]);

    if (loading) {
        return <div className="container text-center py-5">Loading blog...</div>;
    }

    if (!blog) {
        return <div className="container text-center py-5">Blog not found.</div>;
    }

    return (
        <>
            {/* Banner */}
            <section className="banner_area">
                <div className="banner_inner d-flex align-items-center">
                    <div className="container">
                        <div className="banner_content">
                            <h2>{blog.title}</h2>
                            <div className="page_link">
                                <a href="/">Home</a>
                                <span className="mx-2">/</span>
                                <span>Blog Details</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Content */}
            <section className="blog_area section_gap">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="blog_left_sidebar">

                                {/* Blog Image */}
                                {blog.imageUrl && (
                                    <div className="blog_item">
                                        <div className="blog_item_img">
                                            <img
                                                className="img-fluid"
                                                src={`${BASE_URL}${blog.imageUrl}`}
                                                alt={blog.title}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Blog Details */}
                                <div className="blog_details">
                                    <h2>{blog.title}</h2>

                                    <div className="blog_meta">
                                        <span className="mr-3">
                                            <i className="ti-user"></i>
                                            {blog.author || "Admin"}
                                        </span>

                                        <span>
                                            <i className="ti-calendar"></i>
                                            {blog.publishedAt
                                                ? new Date(blog.publishedAt).toLocaleDateString("en-IN", {
                                                    day: "2-digit",
                                                    month: "long",
                                                    year: "numeric"
                                                })
                                                : ""}
                                        </span>
                                    </div>

                                    <p className="mt-3">
                                        {blog.shortDescription}
                                    </p>

                                    <div className="blog_content mt-4">
                                        {blog.content.split("\n").map((paragraph, index) => (
                                            <p key={index}>{paragraph}</p>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default BlogDetails;
