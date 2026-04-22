<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdateArticleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'sometimes|string|max:255',
            'excerpt' => 'sometimes|string',
            'content' => 'sometimes|string',
            'category' => 'sometimes|string',
            'author' => 'sometimes|string',
            'author_role' => 'nullable|string',
            'date' => 'sometimes|date',
            'read_time' => 'sometimes|string',
            'image' => 'nullable|string',
            'tags' => 'nullable|array',
            'emoji' => 'nullable|string',
        ];
    }
}