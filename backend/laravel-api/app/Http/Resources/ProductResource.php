<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->slug, // using slug as ID for frontend
            'name' => $this->name,
            'tagline' => $this->tagline,
            'description' => $this->description,
            'price' => (float) $this->price,
            'oldPrice' => $this->old_price ? (float) $this->old_price : null,
            'image' => $this->image,
            'gallery' => $this->gallery ?? [],
            'category' => $this->category,
            'featured' => $this->featured,
            'ageRange' => $this->age_range,
            'parts' => $this->parts,
            'inStock' => $this->in_stock,
            'rating' => (float) $this->rating,
            'reviews' => $this->reviews_count,
            'specs' => $this->specs,
            'highlights' => $this->highlights,
            'stock' => $this->stock,
        ];
    }
}