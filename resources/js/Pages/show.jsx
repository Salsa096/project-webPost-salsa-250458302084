import { Link } from "@inertiajs/react";
import React from "react";

export default function show({post}) {
    return (
        <div className="min-h-screen bg-gray-300">
            <nav className="bg-gray-800 text-white px-8 py-4 flex justify-between items-center">
                <Link href={"/"} className="font-semibold hover:text-gray-500">Home</Link>
                <Link
                    href={"/formCreate"}
                    className="font-semibold hover:text-gray-500"
                >
                    Create
                </Link>
            </nav>

            <div className="max-w-3xl mx-auto py-12 px-4 justify-center">
                <h1 className="text-3xl font-bold text-center mb-12 text-gray-900">
                    Detail Posts
                </h1>

                <div className="bg-white shadow rounded-lg p-6 border-gray-400">
                    <p className="text-sm text-gray-500 mb-2">
                        Posted On : {new Date(post.created_at).toLocaleString()}
                    </p>
                    <p className="text-gray-900 font-medium text-lg">{post.body}</p>
                </div>
                <div className="mt-6 justify-between flex items-center">
                    <Link href={'/'} className="text-blue-800 font-semibold hover:underline">
                    Back to Home
                    </Link>
                </div>
               

            </div>
        </div>
    );
}
