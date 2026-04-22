<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrderRequest;
use App\Http\Resources\OrderResource;
use App\Services\OrderService;
use Illuminate\Http\Request;
use App\Exceptions\InsufficientStockException;
use App\Exceptions\ProductNotFoundException;
use Stripe\Stripe;
use Stripe\PaymentIntent;

class OrderController extends Controller
{
    protected $orderService;

    public function __construct(OrderService $orderService)
    {
        $this->orderService = $orderService;
    }

    public function store(StoreOrderRequest $request)
    {
        try {
            // 1. Create order using your service (stock validation, totals, etc.)
            $order = $this->orderService->createOrder($request->user()->id, $request->items);
            
            // 2. Create Stripe PaymentIntent
            Stripe::setApiKey(config('cashier.secret'));
            $paymentIntent = PaymentIntent::create([
                'amount' => $order->total * 100, // cents
                'currency' => 'usd',
                'metadata' => [
                    'order_id' => $order->id,
                    'user_id' => $order->user_id,
                ],
            ]);
            
            // 3. Store payment_intent_id on the order
            $order->payment_intent_id = $paymentIntent->id;
            $order->save();
            
            // 4. Return client secret to frontend
            return response()->json([
                'success' => true,
                'data' => new OrderResource($order),
                'clientSecret' => $paymentIntent->client_secret,
            ]);
            
        } catch (InsufficientStockException $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 422);
        } catch (ProductNotFoundException $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 404);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function index(Request $request)
    {
        $orders = $this->orderService->getUserOrders($request->user()->id);
        return OrderResource::collection($orders)->additional(['success' => true]);
    }

    public function updateStatus(Request $request, $orderId)
    {
        $order = $this->orderService->findOrderById($orderId);
        $updated = $this->orderService->updateStatus($order, $request->status);
        return (new OrderResource($updated))->additional(['success' => true]);
    }

    public function cancel(Request $request, $orderId)
    {
        $order = $this->orderService->findOrderById($orderId);
        $cancelled = $this->orderService->cancelOrder($order);
        return (new OrderResource($cancelled))->additional(['success' => true]);
    }
}