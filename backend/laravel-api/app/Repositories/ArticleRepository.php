<?php

namespace App\Repositories;

use App\Models\Article;

class ArticleRepository extends BaseRepository
{
    public function __construct(Article $article)
    {
        parent::__construct($article);
    }

    public function getFiltered(array $filters)
    {
        $query = $this->model->query();

        if (isset($filters['category']) && $filters['category'] !== 'All') {
            $query->where('category', $filters['category']);
        }

        return $query->latest('date')->paginate($filters['per_page'] ?? 9);
    }

    // ✅ Add this function to fix the undefined error
    public function findBySlug(string $slug)
    {
        return $this->model->where('slug', $slug)->firstOrFail();
    }
}