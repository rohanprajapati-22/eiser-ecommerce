import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const LatestBlog = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const API_URL = process.env.REACT_APP_API_URL;
    const BASE_URL = API_URL.replace("/api", "");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await axios.get(`${API_URL}/Blogs`);

                // Display only the latest 3 published blogs
                setBlogs(response.data.slice(0, 3));
            } catch (error) {
                console.error("Error fetching latest blogs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    return (
        <section className="blog-area section_gap_top" id="blog">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-12">
                        <div className="main_title">
                            <h2>
                                <span>Latest Blog</span>
                            </h2>
                            <p>
                                Discover the latest fashion trends and stories
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row">
                    {loading ? (
                        <div className="col-12 text-center">
                            <p>Loading blogs...</p>
                        </div>
                    ) : blogs.length === 0 ? (
                        <div className="col-12 text-center">
                            <p>No blogs available.</p>
                        </div>
                    ) : (
                        blogs.map((blog) => (
                            <div
                                className="col-lg-4 col-md-6"
                                key={blog.id}
                            >
                                <div className="single-blog">
                                    {/* Blog Image */}
                                    <div className="thumb">
                                        {blog.imageUrl && (
                                            <img
                                                className="img-fluid"
                                                src={`${BASE_URL}${blog.imageUrl}`}
                                                alt={blog.title}
                                            />
                                        )}
                                    </div>

                                    {/* Blog Details */}
                                    <div className="short_details">
                                        <div className="meta-top d-flex">
                                            <span>
                                                By {blog.author || "Admin"}
                                            </span>

                                            <span className="ml-3">
                                                {blog.publishedAt
                                                    ? new Date(
                                                          blog.publishedAt
                                                      ).toLocaleDateString(
                                                          "en-IN",
                                                          {
                                                              day: "2-digit",
                                                              month: "short",
                                                              year: "numeric"
                                                          }
                                                      )
                                                    : ""}
                                            </span>
                                        </div>

                                        <Link
                                            className="d-block"
                                            to={`/blog/${blog.slug}`}
                                        >
                                            <h4>{blog.title}</h4>
                                        </Link>

                                        <div className="text-wrap">
                                            <p>
                                                {blog.shortDescription}
                                            </p>
                                        </div>

                                        <Link
                                            to={`/blog/${blog.slug}`}
                                            className="blog_btn"
                                        >
                                            Learn More{" "}
                                            <span className="ml-2 ti-arrow-right"></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default LatestBlog;