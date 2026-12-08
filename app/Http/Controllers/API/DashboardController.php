<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\project;
use App\Models\Task;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function stats(){
        return response()->json([
            'projects_Count' => project::where('user_id', Auth::id())->count(),
            'tasks_Count' => Task::where('user_id', Auth::id())->count(),
            // 'users_Count' => User::count(),
            // 'sales_Count' => Sale::count()
        ]);
    }
}
