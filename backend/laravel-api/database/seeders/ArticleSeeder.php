<?php

namespace Database\Seeders;

use App\Models\Article;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    public function run()
    {
        $articles = [
            [
                'title' => 'Getting Started with Modular Robotics in 2026',
                'slug' => 'getting-started-robotics-2026',
                'excerpt' => 'A comprehensive guide...',
                'content' => 'Full content here...',
                'category' => 'Guide',
                'author' => 'Dr. Sarah Chen',
                'author_role' => 'STEM Director',
                'date' => '2026-03-01',
                'read_time' => '8 min',
                'image' => '/storage/articles/getting-started.png',
                'tags' => json_encode(['beginner', 'education', 'guide']),
                'emoji' => '🤖',
            ],
            // New article
            [
                'title' => 'Advanced Robotics Projects for Teens',
                'slug' => 'advanced-robotics-teens',
                'excerpt' => 'Take your robotics skills to the next level...',
                'content' => 'Full advanced content here...',
                'category' => 'Projects',
                'author' => 'Dr. Alex Martinez',
                'author_role' => 'Robotics Instructor',
                'date' => '2026-03-15',
                'read_time' => '10 min',
                'image' => '/storage/articles/Advanced-Robotics.png',
                'tags' => json_encode(['advanced', 'projects', 'teens']),
                'emoji' => '🛠️',
            ],
        ];

        foreach ($articles as $article) {
            Article::updateOrCreate(
                ['slug' => $article['slug']], // unique identifier
                $article
            );
        }
    }
}