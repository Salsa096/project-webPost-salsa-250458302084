<?php

use App\Http\Controllers\PostsController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('indexp');
    
});

Route::controller( PostsController::class)->group( function ()  {
    Route::get( '/', 'index')->name( 'index.posts');  
    Route::get( '/formCreate', 'formCreate')->name( 'form-create');  
    Route::post( '/Create', 'Create')->name( 'posts-store');  
    Route::get( '/posts/{id}', 'show')->name( 'posts-show');  
    Route::get( '/posts/delete/{id}', 'delete')->name( 'posts-delete');
    Route::get( '/form/update/{id}', 'formUpdate')->name( 'form.update');
    Route::post( '/posts/update/{id}', 'update')->name( 'posts-update');
});
