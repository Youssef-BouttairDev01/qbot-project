<?php

namespace App\Services;

use App\Repositories\ArticleRepository;

class ArticleService
{
    protected $articleRepository;

    public function __construct(ArticleRepository $articleRepository)
    {
        $this->articleRepository = $articleRepository;
    }

    public function list(array $filters)
    {
        return $this->articleRepository->getFiltered($filters);
    }

    public function getBySlug($slug)
    {
        return $this->articleRepository->findBySlug($slug);
    }
}