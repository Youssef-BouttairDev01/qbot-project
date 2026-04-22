<?php

namespace App\Services;

use App\Repositories\ProductRepository;

class ProductService
{
    protected $productRepository;

    public function __construct(ProductRepository $productRepository)
    {
        $this->productRepository = $productRepository;
    }

    public function list(array $filters)
    {
        return $this->productRepository->getFiltered($filters);
    }

    public function getBySlug($slug)
    {
        return $this->productRepository->findBySlug($slug); // implement findBySlug in repository
    }
}