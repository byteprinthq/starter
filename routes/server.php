<?php

use Illuminate\Support\Facades\Route;
use Starter\HelloController;

// /api/client/servers/{server}/extensions/starter. The panel lets every person of a server through: each action checks its own right.
Route::get('/', [HelloController::class, 'show']);
Route::post('/hello', [HelloController::class, 'hello']);
