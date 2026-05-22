<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // Create admin user
        User::updateOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin User',
                'role' => 'admin',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );

        // Create park assistant user
        User::updateOrCreate(
            ['email' => 'assistant@example.com'],
            [
                'name' => 'Park Assistant',
                'role' => 'park_assistant',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );
    }
}
