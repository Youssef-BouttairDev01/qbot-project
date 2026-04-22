<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class ArticleResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'excerpt' => $this->excerpt,
            'content' => $this->content,
            'category' => $this->category,
            'author' => $this->author,
            'author_role' => $this->author_role,
            'date' => $this->date,
            'read_time' => $this->read_time,
            'image' => $this->image,
            'tags' => json_decode($this->tags ?? '[]'),
            'emoji' => $this->emoji,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}