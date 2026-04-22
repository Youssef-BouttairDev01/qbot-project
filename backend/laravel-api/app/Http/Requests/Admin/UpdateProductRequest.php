<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'sometimes|string|max:255',
            'tagline' => 'nullable|string',
            'description' => 'sometimes|string',
            'price' => 'sometimes|numeric|min:0',
            'old_price' => 'nullable|numeric|min:0',
            'image' => 'nullable|string',
            'gallery' => 'nullable|array',
            'category' => 'sometimes|string',
            'featured' => 'boolean',
            'age_range' => 'nullable|string',
            'parts' => 'nullable|integer',
            'in_stock' => 'boolean',
            'stock' => 'sometimes|integer|min:0',
            'rating' => 'nullable|numeric',
            'reviews_count' => 'nullable|integer',
            'specs' => 'nullable|array',
            'highlights' => 'nullable|array',
        ];
    }
}





