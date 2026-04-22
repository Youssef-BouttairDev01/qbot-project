<?php

namespace App\Services;

use App\Models\NewsletterSubscriber;

class NewsletterService
{
    public function subscribe($email)
    {
        return NewsletterSubscriber::firstOrCreate(['email' => $email]);
    }
}