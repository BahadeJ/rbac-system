<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTransactionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'amount' => 'required|numeric|min:1',
            'type'   => 'required|in:deposit,withdrawal',
            'account_number' => 'required|string|min:5',
            'notes'  => 'nullable|string|max:255',
        ];
    }
}
