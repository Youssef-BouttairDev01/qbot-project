<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // admin middleware already protects
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'tagline' => 'nullable|string',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'old_price' => 'nullable|numeric|min:0',
            'image' => 'nullable|string',
            'gallery' => 'nullable|array',
            'category' => 'required|string',
            'featured' => 'boolean',
            'age_range' => 'nullable|string',
            'parts' => 'nullable|integer',
            'in_stock' => 'boolean',
            'stock' => 'required|integer|min:0', // 🔥 IMPORTANT
            'rating' => 'nullable|numeric',
            'reviews_count' => 'nullable|integer',
            'specs' => 'nullable|array',
            'highlights' => 'nullable|array',
        ];
    }
}