import { useForm } from "@inertiajs/react";
import React, { useState } from "react";
import { Link } from '@inertiajs/react';

export default function update({postss}) {
    const { data, setData, post, processing, reset } = useForm({ body: postss.body, });

    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        post((`/posts/update/${postss.id}`), {
            onSucces: () => {
                reset();
                setLoading(false);
            },

            onError: () => {
                setLoading(false);
            },
        });
    };

    return (
        <div className="min-h-screen bg-gray-300">
            <nav className="bg-gray-800 text-white px-8 py-4 flex justify-between items-center">
                <Link href={"/"} className="font-semibold hover:text-gray-500">
                    Home
                </Link>
                <Link
                    href={"/formCreate"}
                    className="font-semibold hover:text-gray-500"
                >
                    Create
                </Link>
            </nav>

            <div className="max-w-3xl mx-auto py-12 px-4">
                <h1 className="text-3xl font-bold text-center mb-12 text-gray-900">
                    Form Edit Posts
                </h1>

                <form onSubmit={handleSubmit}>
                    <div className="mb-5">
                        <label
                            className="block text-gray-700 font-semibold mb-2"
                            htmlFor="body"
                        >
                            Posts
                        </label>
                        <textarea
                            name="body"
                            id="body"
                            value={data.body}
                            onChange={(e) => setData("body", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-3 Focus:ring-2 focus:ring-blue-500
                            focus:outline-none"
                            placeholder="Type your post..."
                            rows="4"
                            required
                        ></textarea>
                    </div>

                    {/* { Animasi Loading} */}
                    {loading ? (
                        <div className="flex justify-center items-center py-2">
                            <div className="w-3 h-3 bg-gray-800 rounded-full animate-bounce mr-1"></div>
                            <div className="w-3 h-3 bg-gray-800 rounded-full animate-bounce delay-150 mr-1"></div>
                            <div className="w-3 h-3 bg-gray-800 rounded-full animate-bounce delay-300"></div>
                        </div>
                    ) : (
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-gray-800 text-white py-2 rounded-lg
                                font-semibold hover:bg-gray-700 transition"
                        >
                            Submit Data Post
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
}
