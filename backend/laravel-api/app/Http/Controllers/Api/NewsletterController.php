<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreNewsletterRequest;
use App\Services\NewsletterService;

class NewsletterController extends Controller
{
    protected $newsletterService;

    public function __construct(NewsletterService $newsletterService)
    {
        $this->newsletterService = $newsletterService;
    }

    public function store(StoreNewsletterRequest $request)
    {
        $this->newsletterService->subscribe($request->email);
        return response()->json(['message' => 'Subscribed successfully'], 201);
    }
}