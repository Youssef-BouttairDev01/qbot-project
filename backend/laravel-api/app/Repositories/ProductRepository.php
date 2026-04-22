<?php

namespace App\Repositories;

use App\Models\Product;

class ProductRepository extends BaseRepository
{
    public function __construct(Product $product)
    {
        parent::__construct($product);
    }

    public function getFiltered(array $filters)
    {
        $query = $this->model->query();

        if (isset($filters['category']) && $filters['category'] !== 'all') {
            $query->where('category', $filters['category']);
        }

        if (isset($filters['search'])) {
            $query->where(function ($q) use ($filters) {
                $q->where('name', 'like', '%' . $filters['search'] . '%')
                  ->orWhere('tagline', 'like', '%' . $filters['search'] . '%');
            });
        }

        // Sorting
        switch ($filters['sort'] ?? 'default') {
            case 'price-asc':
                $query->orderBy('price', 'asc');
                break;
            case 'price-desc':
                $query->orderBy('price', 'desc');
                break;
            case 'rating':
                $query->orderBy('rating', 'desc');
                break;
            default:
                $query->orderBy('featured', 'desc')->orderBy('created_at', 'desc');
        }

        return $query->paginate($filters['per_page'] ?? 12);
    }

    public function findBySlug($slug)
    {
        return \App\Models\Product::where('slug', $slug)->firstOrFail();
    }
}