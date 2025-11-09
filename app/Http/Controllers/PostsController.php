<?php

namespace App\Http\Controllers;

use App\Models\Posts;
use Illuminate\Http\Request;
use Inertia\Inertia;


class PostsController extends Controller
{
    public function index(){
        $posts = Posts::latest()->get();
        return Inertia::render( 'indexp', compact( 'posts'));
    }

    public function formCreate(){
        return Inertia::render('create');
    }

    public function Create(Request $request) {
        $request->validate( [
            'body' => 'required',
        ]);
        Posts::create( [
            'body' => $request->body,
        ]);
        return redirect()->route( 'index.posts');
    }

    public function show($id) {
        $post = Posts::findOrFail($id);
        return Inertia::render('show', compact('post'));
    }

    public function delete($id){
        $post = Posts::findOrFail($id);
        $post->delete();
        return redirect()->route( 'index.posts');
    }

    public function formUpdate($id) {
        $postss = Posts::findOrFail($id);
        return Inertia::render( 'update', compact('postss'));
    }

    public function update(Request $request, $id) {
        $request->validate( [
            'body' => 'required',

        ]);
        $postss = Posts::findOrFail( $id);
        $postss->update( [
            'body' => $request->body,
        ]);
        return redirect()->route( 'index.posts');
    }
}
