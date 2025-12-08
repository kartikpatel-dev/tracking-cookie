<?php
namespace App\Http\Controllers;

use App\Models\TrackingCode;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TrackingCodeController extends Controller
{
    public function index()
    {
        // TEMP: load all tracking codes (no user filtering)
        $trackingCodes = \App\Models\TrackingCode::orderByDesc('created_at')
            ->get(['id', 'name', 'is_active', 'created_at']);

        return Inertia::render('Settings/TrackingCodes/Index', [
            'trackingCodes' => $trackingCodes,
        ]);
    }

    public function create()
    {
        return Inertia::render('Settings/TrackingCodes/Create');
    }

    // public function store(Request $request)
    // {
    //     $data = $request->validate([
    //         'name'   => ['required', 'string', 'max:255'],
    //         'script_code' => ['required', 'string'],
    //         'is_active' => ['boolean'],
    //     ]);

    //     $data['user_id'] = $request->user()->id;
    //     $data['is_active'] = $data['is_active'] ?? true;

    //     $request->user()->trackingCodes()->create($data);

    //     return redirect()
    //         ->route('settings.tracking-codes.index')
    //         ->with('success', __('Tracking code created successfully.'));
    // }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'      => ['required', 'string', 'max:255'],
            'script_code'    => ['required', 'string'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        // If the checkbox is missing from the request, default to false
        $data['is_active'] = $data['is_active'] ?? false;

        // 🚫 DO NOT use $request->user() here (no auth yet)
        // ❌ $data['user_id'] = $request->user()->id;

        TrackingCode::create($data);

        return redirect()
            ->route('settings.tracking-codes.index')
            ->with('success', 'Tracking code created successfully.');
    }

    public function edit(TrackingCode $trackingCode)
    {
        $this->authorize('update', $trackingCode); // optional

        return Inertia::render('Settings/TrackingCodes/Edit', [
            'trackingCode' => $trackingCode->only('id', 'name', 'script_code', 'is_active'),
        ]);
    }

    public function update(Request $request, TrackingCode $trackingCode)
    {
        $this->authorize('update', $trackingCode);

        $data = $request->validate([
            'name'   => ['required', 'string', 'max:255'],
            'script_code' => ['required', 'string'],
            'is_active' => ['boolean'],
        ]);

        $trackingCode->update($data);

        return redirect()
            ->route('settings.tracking-codes.index')
            ->with('success', __('Tracking code updated successfully.'));
    }

    public function destroy(TrackingCode $trackingCode)
    {
        $this->authorize('delete', $trackingCode);

        $trackingCode->delete();

        return redirect()
            ->route('settings.tracking-codes.index')
            ->with('success', __('Tracking code deleted successfully.'));
    }
}
