<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Services\ProductService;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    protected $productService;

    public function __construct(ProductService $productService)
    {
        $this->productService = $productService;
    }

    public function index(Request $request)
    {
        $filters = $request->validate([
            'category' => 'nullable|in:all,starter,advanced,professional',
            'search' => 'nullable|string',
            'sort' => 'nullable|in:default,price-asc,price-desc,rating',
            'per_page' => 'nullable|integer|min:1|max:100',
        ]);

        $products = $this->productService->list($filters);
        return ProductResource::collection($products);
    }

    public function show($slug)
    {
        $product = $this->productService->getBySlug($slug);
        return new ProductResource($product);
    }
}