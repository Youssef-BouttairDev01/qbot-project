<?php

namespace App\Services;

use App\Repositories\OrderRepository;
use App\Repositories\ProductRepository;
use Illuminate\Support\Facades\DB;
use App\Exceptions\ProductNotFoundException;
use App\Exceptions\InsufficientStockException;

class OrderService
{
    protected $orderRepository;
    protected $productRepository;

    public function __construct(OrderRepository $orderRepository, ProductRepository $productRepository)
    {
        $this->orderRepository = $orderRepository;
        $this->productRepository = $productRepository;
    }

    public function createOrder($userId, array $items)
    {
        return DB::transaction(function () use ($userId, $items) {
            $subtotal = 0;
            $orderItems = [];

            foreach ($items as $item) {
                $product = $this->productRepository->findBySlug($item['product_id']);
                if (!$product) {
                    throw new ProductNotFoundException("Product {$item['product_id']} not found.");
                }
                if ($product->stock < $item['quantity']) {
                    throw new InsufficientStockException("Only {$product->stock} units of {$product->name} are available.");
                }

                $subtotal += $product->price * $item['quantity'];
                $orderItems[] = [
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                ];

                $product->decrement('stock', $item['quantity']);
            }

            $tax = round($subtotal * 0.10, 2);
            $total = $subtotal + $tax;

            $order = $this->orderRepository->create([
                'user_id' => $userId,
                'subtotal' => $subtotal,
                'tax' => $tax,
                'total' => $total,
                'status' => 'pending',
            ]);

            $order->items()->createMany($orderItems);

            return $order->load('items.product');
        });
    }

    public function getUserOrders($userId, $perPage = 10)
    {
        return $this->orderRepository->getUserOrders($userId, $perPage);
    }

    public function findOrderById($orderId)
    {
        return $this->orderRepository->findOrderWithItems($orderId);
    }

    public function updateStatus($order, string $status)
    {
        $allowed = ['pending', 'completed', 'cancelled', 'refunded'];
        if (!in_array($status, $allowed)) {
            throw new \Exception("Invalid status");
        }
        $order->status = $status;
        $order->save();
        return $order;
    }

    public function cancelOrder($order)
    {
        if ($order->status === 'cancelled') {
            throw new \Exception("Order already cancelled");
        }

        foreach ($order->items as $item) {
            $item->product->increment('stock', $item->quantity);
        }

        $order->status = 'cancelled';
        $order->save();

        return $order;
    }
}