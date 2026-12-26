<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Mail;

class AouthController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|unique:users,email',
            'password' => 'required|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()->first()
            ], 422);
        }

        $code = (string) random_int(100000, 999999);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'email_verification_code' => Hash::make($code),
            'email_verification_expires_at' => now()->addMinutes(10),
        ]);

// make otp on the server

if (app()->environment('local')) {
    logger("Verification code for {$user->email}: {$code}");
} else {
    Mail::raw("Your PM verification code is: {$code}\n\nThis code expires in 10 minutes.", function($message) use ($user) {
        $message->to($user->email)->subject('PM Email Verification');
    });
}


        // Mail::raw(
        //     "Your PM verification code is: {$code}\n\nThis code expires in 10 minutes.",
        //     function ($message) use ($user) {
        //         $message->to($user->email)
        //             ->subject('PM Email Verification');
        //     }
        // );

        return response()->json([
            'message' => 'Verification code sent to your email.',
            'email' => $user->email,
        ], 201);
    }

    public function verifyEmail(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'code' => 'required|digits:6',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()->first()
            ], 422);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'message' => 'User not found.'
            ], 404);
        }

        if ($user->email_verified_at) {
            return response()->json([
                'message' => 'Email is already verified.'
            ], 200);
        }

        if (
            !$user->email_verification_code ||
            !$user->email_verification_expires_at ||
            now()->greaterThan($user->email_verification_expires_at)
        ) {
            return response()->json([
                'message' => 'Verification code expired. Please register again or request a new code.'
            ], 422);
        }

        if (!Hash::check($request->code, $user->email_verification_code)) {
            return response()->json([
                'message' => 'Invalid verification code.'
            ], 422);
        }

        $user->email_verified_at = now();
        $user->email_verification_code = null;
        $user->email_verification_expires_at = null;
        $user->save();

        return response()->json([
            'message' => 'Email verified successfully. You can now log in.'
        ], 200);
    }

    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()->first()
            ], 422);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Wrong email or password.'
            ], 401);
        }

        if (!$user->email_verified_at) {
            return response()->json([
                'message' => 'Please verify your email before logging in.'
            ], 403);
        }

        $token = $user->createToken('aouth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login successfully.',
            'user' => $user,
            'token' => $token,
        ], 200);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully.'
        ], 200);
    }
}
