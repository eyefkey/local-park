<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreParkingCarRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // Allow both public and authenticated users to create parking registrations
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'contact_number' => ['required','string','regex:/^[0-9]{11}$/','size:11'],
            'plate_number' => 'required|string|max:7',
            'license_number' => 'required|string|max:20',
        ];
    }
}
