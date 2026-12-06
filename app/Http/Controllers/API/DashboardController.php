<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\project;
use App\Models\Task;
use App\Models\User;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats(){
        return response()->json([
            'projects_Count' => project::count(),
            'tasks_Count' => Task::count(),
            // 'users_Count' => User::count(),
            // 'sales_Count' => Sale::count()
        ]);
    }
}
