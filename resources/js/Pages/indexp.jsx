import { Link, router } from "@inertiajs/react";

export default function indexp({posts}) {
  return (
    <div className="min-h-screen bg-gray-300">
        <nav className="bg-gray-800 text-white px-8 py-4 flex justify-between items-center">
            <Link className="font-semibold hover:text-gray-500">Home</Link>
            <Link href={'/posts/{post.id}'} className="font-semibold hover:text-gray-500">Create</Link>
        </nav>

        <div className="max-w-3xl mx-auto py-12 px-4">
            <h1 className="text-3xl font-bold text-center mb-12 text-gray-900">Home Web Posts</h1>


            {/* {List Post} */}
            {posts.length === 0 ? (
                <p className="taxt-center text-gray-800">Tidak ada Post</p>
            ) : ( 
               <div className="space-y-6">
                {posts.map((post) => (
                    <div className="bg-white shadow rounded-lg p-5 border border-gray-300" key={post.id}>
                        <p className="text-sm text-gray-500 mb-1">Posted On : {new Date(post.created_at).toLocaleString()}</p>
                        <p className="text-gray-900 font-medium">{post.body}</p>
                      
                   <div className="flex justify-between items-center">
                      <Link href={`/posts/${post.id}`} className="font-seminold text-blue-800" >Read More...</Link>

                         <Link href={`/posts/delete/${post.id}`} className="text-red-800 font-semibold hover:underline">
                    Delete post
                    </Link>
                    <Link href={`/form/update/${post.id}`} className="text-purple-800 font-semibold hover:underline">
                    Update post
                    </Link>
                   </div>

                    </div>
                ))}
               </div>
            )}
        </div>
    </div>
  );
}

