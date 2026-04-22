<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class OrderItemResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'product_id' => $this->product->slug ?? $this->product_id,
            'name' => $this->product->name ?? null,
            'quantity' => $this->quantity,
            'price' => (float) $this->price,
            'image' => $this->product->image ?? null,
        ];
    }
}