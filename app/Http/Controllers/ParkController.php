<?php

namespace App\Http\Controllers;

use App\Models\ParkingCar;
use App\Http\Requests\StoreParkingCarRequest;
use App\Http\Requests\UpdateParkingCarRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class ParkController extends Controller
{
    /**
     * Display the welcome page with parking cars data
     */
    public function welcome()
    {
        $parkingCars = ParkingCar::latest()->get();
        
        return Inertia::render('welcome', [
            'parkingCars' => $parkingCars
        ]);
    }

    /**
     * Display the dashboard with parking cars data
     */
    public function dashboard()
    {
        $parkingCars = ParkingCar::latest()->get();
        
        return Inertia::render('dashboard', [
            'parkingCars' => $parkingCars
        ]);
    }

    /**
     * Store a new parking registration
     */
    public function store(StoreParkingCarRequest $request)
    {
        try {
            $validated = $request->validated();
            $parkingCar = ParkingCar::create([
                'full_name' => $validated['full_name'],
                'email' => $validated['email'],
                'contact_number' => $validated['contact_number'],
                'plate_number' => strtoupper($validated['plate_number']),
                'license_number' => strtoupper($validated['license_number']),
            ]);

            return back()->with('success', 'Parking registration submitted successfully!');
        } catch (\Exception $e) {
            Log::error('Failed to create ParkingCar: ' . $e->getMessage());
            return back()->with('error', 'Failed to register parking car');
        }
    }

    /**
     * Update a parking registration
     */
    public function update(UpdateParkingCarRequest $request, ParkingCar $parkingCar)
    {
        try {
            $validated = $request->validated();
            $parkingCar->update([
                'full_name' => $validated['full_name'],
                'email' => $validated['email'],
                'contact_number' => $validated['contact_number'],
                'plate_number' => strtoupper($validated['plate_number']),
                'license_number' => strtoupper($validated['license_number']),
            ]);

            return redirect()->back()->with('success', 'Parking registration updated successfully!');
        } catch (\Exception $e) {
            Log::error('Failed to update ParkingCar id=' . $parkingCar->id . ' : ' . $e->getMessage());
            return redirect()->back()->with('error', 'Failed to update parking registration');
        }
    }

    /**
     * Delete a parking registration
     */
    public function destroy(ParkingCar $parkingCar)
    {
        try {
            $parkingCar->delete();
            return back()->with('success', 'Parking registration deleted successfully!');
        } catch (\Exception $e) {
            Log::error('Failed to delete ParkingCar id=' . $parkingCar->id . ' : ' . $e->getMessage());
            return back()->with('error', 'Failed to delete parking registration');
        }
    }


    public function index()
    {
        $parkingCars = ParkingCar::all();
        return response()->json($parkingCars);
    }
}
