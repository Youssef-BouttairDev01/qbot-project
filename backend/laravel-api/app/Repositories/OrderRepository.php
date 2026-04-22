<?php

namespace App\Repositories;

use App\Models\Order;

class OrderRepository extends BaseRepository
{
    public function __construct(Order $order)
    {
        parent::__construct($order);
    }

    public function getUserOrders($userId, $perPage = 10)
    {
        return $this->model
            ->where('user_id', $userId)
            ->with('items.product')
            ->latest()
            ->paginate($perPage);
    }

    public function findOrderWithItems($orderId)
    {
        return $this->model
            ->with('items.product')
            ->findOrFail($orderId);
    }
}