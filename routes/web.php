<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TrackingCodeController;
use Inertia\Inertia;
/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// Route::get('/', function () {
//     return view('welcome');
// });

Route::get('/', function () {
    return Inertia::render('Test/Index');
});

// Route::middleware(['auth', 'verified'])
//     ->prefix('settings')
//     ->name('settings.')
//     ->group(function () {
//         Route::resource('tracking-codes', TrackingCodeController::class)
//             ->except('show');
//     });

// Route::prefix('settings')
//     ->name('settings.')
//     ->group(function () {
//         Route::resource('tracking-codes', TrackingCodeController::class)
//             ->except('show');
//     });

Route::prefix('settings')
    ->name('settings.') // <--- put this back
    ->group(function () {
        Route::resource('tracking-codes', \App\Http\Controllers\TrackingCodeController::class)
            ->except('show');
    });

Route::prefix('customer')->group(function () {
    Route::get('/test', function () {
        // For now, we’ll pretend the "page creator" is the currently logged-in user.
        // Later you can replace this with $page->user or similar.
        $user = auth()->user();

        $trackingCodes = [];

        if ($user) {
            $trackingCodes = TrackingCode::where('user_id', $user->id)
                ->where('is_active', true)
<<<<<<< HEAD
                ->get(['id', 'name', 'script']);
=======
                ->get(['id', 'name', 'script_code']);
>>>>>>> f2cf604 (latest some file missing to upload)
        }

        return Inertia::render('Customer/TestPage', [
            'trackingCodes' => $trackingCodes,
        ]);
    })->name('customer.test');
});
// Route::middleware(['auth', 'verified'])->group(function () {
//     // ... other routes
    
//     Route::resource('tracking-codes', TrackingCodeController::class)
//         ->except(['show']);
// });

// // Customer-facing routes
// Route::prefix('customer')->group(function () {
//     Route::get('/{page}', [CustomerPageController::class, 'show'])
//         ->name('customer.page');
// });