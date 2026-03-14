<?php

use App\Http\Controllers\Admin\BlogController as AdminBlogController;
use App\Http\Controllers\Admin\PortfolioController as AdminPortfolioController;
use App\Http\Controllers\Admin\QuoteController as AdminQuoteController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Public\BlogController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\NewsletterController;
use App\Http\Controllers\Webhook\ResendWebhookController;
use App\Models\Portfolio;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Webhook route (no auth required)
Route::post('/webhooks/resend', [ResendWebhookController::class, 'handle'])->name('webhooks.resend');

Route::get('/', function () {
    $portfolios = Portfolio::where('is_active', true)->orderBy('sort_order')->get();

    return Inertia::render('Welcome', [
        'portfolios' => $portfolios,
    ]);
})->name('home');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/services', function () {
    return Inertia::render('Services');
})->name('services');

Route::get('/portfolio', function () {
    return Inertia::render('Portfolio');
})->name('portfolio');

Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog.show');

Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

Route::post('/newsletter', [NewsletterController::class, 'store'])->name('newsletter.store');

// Policy pages
Route::get('/T&C', function () {
    return Inertia::render('Policies/TermsConditions');
})->name('terms');

Route::get('/privacy_policy', function () {
    return Inertia::render('Policies/PrivacyPolicy');
})->name('privacy_policy');

Route::get('/refund_policy', function () {
    return Inertia::render('Policies/RefundPolicy');
})->name('refund_policy');

Route::get('/return_policy', function () {
    return Inertia::render('Policies/ReturnPolicy');
})->name('return_policy');

Route::get('/shipping_policy', function () {
    return Inertia::render('Policies/ShippingPolicy');
})->name('shipping_policy');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Admin Routes
    Route::prefix('admin')->name('admin.')->group(function () {
        // Blogs
        Route::get('/blogs', [AdminBlogController::class, 'index'])->name('blogs.index');
        Route::get('/blogs/create', [AdminBlogController::class, 'create'])->name('blogs.create');
        Route::post('/blogs', [AdminBlogController::class, 'store'])->name('blogs.store');
        Route::get('/blogs/{id}/edit', [AdminBlogController::class, 'edit'])->name('blogs.edit');
        Route::put('/blogs/{id}', [AdminBlogController::class, 'update'])->name('blogs.update');
        Route::delete('/blogs/{id}', [AdminBlogController::class, 'destroy'])->name('blogs.destroy');

        // Quotes
        Route::get('/quotes', [AdminQuoteController::class, 'index'])->name('quotes.index');
        Route::get('/quotes/{id}', [AdminQuoteController::class, 'show'])->name('quotes.show');
        Route::put('/quotes/{id}', [AdminQuoteController::class, 'update'])->name('quotes.update');
        Route::post('/quotes/{id}/reply', [AdminQuoteController::class, 'reply'])->name('quotes.reply');
        Route::delete('/quotes/{id}', [AdminQuoteController::class, 'destroy'])->name('quotes.destroy');

        // Portfolios
        Route::get('/portfolios', [AdminPortfolioController::class, 'index'])->name('portfolios.index');
        Route::get('/portfolios/create', [AdminPortfolioController::class, 'create'])->name('portfolios.create');
        Route::post('/portfolios', [AdminPortfolioController::class, 'store'])->name('portfolios.store');
        Route::get('/portfolios/{id}/edit', [AdminPortfolioController::class, 'edit'])->name('portfolios.edit');
        Route::put('/portfolios/{id}', [AdminPortfolioController::class, 'update'])->name('portfolios.update');
        Route::delete('/portfolios/{id}', [AdminPortfolioController::class, 'destroy'])->name('portfolios.destroy');

        // Newsletter
        Route::get('/subscribers', function () {
            return Inertia::render('Admin/Newsletter/Index');
        })->name('subscribers.index');
    });
});

require __DIR__.'/auth.php';
