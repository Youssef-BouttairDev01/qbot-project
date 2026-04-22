<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ArticleResource;
use App\Services\ArticleService;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    protected $articleService;

    public function __construct(ArticleService $articleService)
    {
        $this->articleService = $articleService;
    }

    public function index(Request $request)
    {
        $filters = $request->validate([
            'category' => 'nullable|string',
            'per_page' => 'nullable|integer',
        ]);

        $articles = $this->articleService->list($filters);
        return ArticleResource::collection($articles);
    }

    public function show($slug)
    {
        $article = $this->articleService->getBySlug($slug);
        return new ArticleResource($article);
    }
}