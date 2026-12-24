<?php

declare(strict_types=1);

namespace Starter;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Pterodactyl\Facades\Activity;
use Pterodactyl\Models\Server;

final class HelloController
{
    public function show(Request $request, Server $server): JsonResponse
    {
        abort_unless($request->user()->can('ext.starter.view', $server), 403);

        return new JsonResponse(['name' => $server->name]);
    }

    /** Whatever changes something on a server goes into its activity log. The sentence is in resources/activity. */
    public function hello(Request $request, Server $server): Response
    {
        abort_unless($request->user()->can('ext.starter.view', $server), 403);
        Activity::event('server:starter.hello')->subject($server)->log();

        return response()->noContent();
    }
}
