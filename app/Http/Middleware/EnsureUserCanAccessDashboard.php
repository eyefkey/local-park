<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserCanAccessDashboard
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Check if user is authenticated
        if (!auth()->check()) {
            return redirect()->route('login');
        }

        // Check if user can access dashboard (only admins)
        if (!auth()->user()->canAccessDashboard()) {
            // Park assistants cannot access dashboard
            abort(403, 'Access denied. Park assistants do not have permission to access the dashboard.');
        }

        return $next($request);
    }
}
