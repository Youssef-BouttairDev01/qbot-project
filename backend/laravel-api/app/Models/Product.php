<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'slug', 'tagline', 'description', 'price', 'old_price',
        'image', 'category', 'featured', 'age_range', 'parts', 'in_stock',
        'rating', 'reviews_count', 'specs', 'highlights','stock'
    ];

    protected $casts = [
        'specs' => 'array',
        'highlights' => 'array',
        'featured' => 'boolean',
        'gallery' => 'array',
        'in_stock' => 'boolean',
    ];

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }
}