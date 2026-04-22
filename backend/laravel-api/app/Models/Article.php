<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'slug', 'excerpt', 'content', 'category', 'author',
        'author_role', 'date', 'read_time', 'image', 'tags', 'emoji'
    ];

    protected $casts = [
        'tags' => 'array',
        'date' => 'date',
    ];
}