<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    public function run()
    {
        // Ensure product 1 exists
        $order = Order::create([
            'user_id' => 2, // Jane Doe
            'status' => 'pending',
            'subtotal' => 149,
            'tax' => 14.9,
            'total' => 163.9,
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => 1, // QBOT Scout ID
            'quantity' => 1,
            'price' => 149,
        ]);
    }
}