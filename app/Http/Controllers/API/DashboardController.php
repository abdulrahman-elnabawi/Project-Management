<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\project;
use App\Models\Task;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function stats()
    {
        $userId = Auth::id();

        $projectsCount = project::where('user_id', $userId)
            ->orWhereHas('members', function ($query) use ($userId) {
                $query->where('users.id', $userId);
            })
            ->count();

        $tasksCount = Task::where('user_id', $userId)->count();

        return response()->json([
            'projects_Count' => $projectsCount,
            'tasks_Count' => $tasksCount,
        ]);
    }
}