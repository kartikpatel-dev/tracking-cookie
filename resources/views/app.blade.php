<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title inertia>{{ config('app.name', 'Your App') }}</title>

    {{-- Ziggy: exposes routes to ziggy-js --}}
    @routes

    {{-- Vite + React (adjust app.tsx/app.jsx/app.js as needed) --}}
    @viteReactRefresh
    @vite(['resources/js/app.tsx', 'resources/css/app.css'])

    @inertiaHead
</head>
<body class="font-sans antialiased">
    @inertia
</body>
</html>
