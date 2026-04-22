<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StoreArticleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'excerpt' => 'required|string',
            'content' => 'required|string',
            'category' => 'required|string',
            'author' => 'required|string',
            'author_role' => 'nullable|string',
            'date' => 'required|date',
            'read_time' => 'required|string',
            'image' => 'nullable|string',
            'tags' => 'nullable|array',
            'emoji' => 'nullable|string',
        ];
    }
}