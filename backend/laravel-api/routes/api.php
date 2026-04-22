<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\NewsletterController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/users/register', [AuthController::class, 'register']);
Route::post('/users/login', [AuthController::class, 'login']);

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{slug}', [ProductController::class, 'show']);

Route::get('/articles', [ArticleController::class, 'index']);
Route::get('/articles/{slug}', [ArticleController::class, 'show']);

Route::post('/contact', [ContactController::class, 'store']);
Route::post('/newsletter', [NewsletterController::class, 'store']);

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/users/logout', [AuthController::class, 'logout']);
    Route::get('/users/me', [AuthController::class, 'me']);

    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);

    // Admin routes
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::apiResource('products', \App\Http\Controllers\Api\Admin\ProductController::class);
        // Add other admin resources as needed

        Route::post('/upload', [\App\Http\Controllers\Api\Admin\UploadController::class, 'store']);
        Route::apiResource('users', \App\Http\Controllers\Api\Admin\UserController::class)->only(['index', 'update', 'destroy']);
        Route::apiResource('articles', \App\Http\Controllers\Api\Admin\ArticleController::class);
        Route::apiResource('orders', \App\Http\Controllers\Api\Admin\OrderController::class)->only(['index']);
        Route::patch('orders/{order}/status', [\App\Http\Controllers\Api\Admin\OrderController::class, 'updateStatus']);
    });
});