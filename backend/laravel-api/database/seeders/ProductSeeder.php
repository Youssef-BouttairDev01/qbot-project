<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run()
    {
        $products = [
            [
                'name' => 'QBOT Scout',
                'slug' => 'scout-01',
                'tagline' => 'First steps in modular robotics',
                'description' => 'The Scout is the perfect entry point...',
                'price' => 149,
                'old_price' => null,
                'image' => '/storage/products/scout-01.png', // main image
                'gallery' => [ // additional images
                    '/storage/products/scout-01-2.png',
                    '/storage/products/scout-01-3.png',
                    '/storage/products/scout-01-4.png',
                ],
                'category' => 'starter',
                'featured' => false,
                'age_range' => '8+',
                'parts' => 127,
                'in_stock' => true,
                'rating' => 4.8,
                'reviews_count' => 342,
                'specs' => json_encode([
                    ['label' => 'Modules', 'value' => '12'],
                    ['label' => 'Sensors', 'value' => '3'],
                    ['label' => 'Battery', 'value' => '4h'],
                ]),
                'highlights' => json_encode([
                    'Block-based visual programming',
                    '3 integrated sensors',
                    'Rechargeable 4-hour battery',
                ]),
            ],
            [
                'name' => 'QBOT Explorer',
                'slug' => 'explorer-01',
                'tagline' => 'Advanced exploration robot',
                'description' => 'The Explorer is designed for more advanced modular robotics projects...',
                'price' => 299,
                'old_price' => 349,
                'image' => '/storage/products/explorer-01.png',
                'gallery' => [
                    '/storage/products/explorer-01-2.png',
                    '/storage/products/explorer-01-3.png',
                    '/storage/products/explorer-01-4.png',
                ],
                'category' => 'advanced',
                'featured' => true,
                'age_range' => '10+',
                'parts' => 256,
                'in_stock' => true,
                'rating' => 4.9,
                'stock' => 10,
                'reviews_count' => 128,
                'specs' => json_encode([
                    ['label' => 'Modules', 'value' => '24'],
                    ['label' => 'Sensors', 'value' => '8'],
                    ['label' => 'Battery', 'value' => '6h'],
                ]),
                'highlights' => json_encode([
                    'Advanced AI capabilities',
                    '8 integrated sensors',
                    'Rechargeable 6-hour battery',
                ]),
            ],
            // Add more products as needed
        ];

        foreach ($products as $product) {
            // Convert gallery array to JSON if needed (Eloquent will handle)
            Product::updateOrCreate(
                ['slug' => $product['slug']],
                $product
            );
        }
    }
}