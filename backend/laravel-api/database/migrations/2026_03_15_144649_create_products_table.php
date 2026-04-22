<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('tagline');
            $table->text('description');
            $table->decimal('price', 10, 2);
            $table->decimal('old_price', 10, 2)->nullable();
            $table->string('image');
            $table->enum('category', ['starter', 'advanced', 'professional']);
            $table->boolean('featured')->default(false);
            $table->string('age_range');
            $table->integer('parts');
            $table->boolean('in_stock')->default(true);
            $table->float('rating')->default(0);
            $table->integer('reviews_count')->default(0);
            $table->json('specs')->nullable(); // array of {label, value}
            $table->json('highlights')->nullable(); // array of strings
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('products');
    }
};