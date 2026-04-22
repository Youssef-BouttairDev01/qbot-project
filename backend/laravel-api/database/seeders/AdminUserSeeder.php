<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@example.com'], // unique key
            [
                'name' => 'Youssef',
                'email' => 'youssef@admin.com',
                'password' => Hash::make('youssefrajac3'),
                'role' => 'admin',
            ]
        );
    }
}