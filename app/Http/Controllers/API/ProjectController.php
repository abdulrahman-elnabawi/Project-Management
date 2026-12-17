<?php

namespace App\Http\Controllers\API;
use App\Models\Project;
use Illuminate\Support\Str;
use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
   public function index()
{
    $projects = Project::with('tasks')
        ->where('user_id', Auth::id())
        ->orWhereHas('members', function ($query) {
            $query->where('users.id', Auth::id());
        })
        ->get();

    return response()->json($projects, 200);
}
    /**
     * Store a newly created resource in storage.
     */
 public function store(Request $request)
{
    $validator = Validator::make($request->all(), [
        'name' => 'required|max:255',
        'description' => 'nullable|string',
        'due_date' => 'nullable|date'
    ]);

    if ($validator->fails()) {
        return response()->json([
            'message' => $validator->errors()
        ], 400);
    }

    // Generate a unique project code
    do {
        $code = 'PRJ-' . strtoupper(Str::random(8));
    } while (Project::where('project_code', $code)->exists());

    $project = Project::create([
        'name' => $request->name,
        'description' => $request->description,
        'due_date' => $request->due_date,
        'user_id' => Auth::id(),
        'project_code' => $code
    ]);

    return response()->json($project, 201);
}
    /**
     * Display the specified resource.
     */
   public function show(string $id)
{
    $project = Project::with('tasks')->find($id);

    if (!$project) {
        return response()->json([
            'message' => 'Project not found'
        ], 404);
    }

    // Check if the logged-in user is the Leader
    $isLeader = (int) $project->user_id === (int) Auth::id();

    // Check if the logged-in user is a Teammate
    $isMember = $project->members()
        ->where('users.id', Auth::id())
        ->exists();

    // Only the Leader and project members can view the project
    if (!$isLeader && !$isMember) {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $data = $project->toArray();

    // Send the role to React
    $data['is_leader'] = $isLeader;

    // Never send the invitation code to Teammates
    if (!$isLeader) {
        unset($data['project_code']);
    }

    return response()->json($data, 200);
}
    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
          $project = project::find($id);
        if(!$project){
            return response()->json(['message'=>'Project not found'],404);
        }
          
        $validator =Validator::make($request->all(),[
            'name'=>'required|max:255',
            'description'=>'nullable|string',
            'due_date'=>'nullable|date'

        ]);
        if($validator->fails()){
            return response()->json(['message' => $validator->errors()],400);
        }

$data['name']=$request->name;
$data['description']=$request->description;
$data['due_date']=$request->due_date;
$data['user_id']=Auth::id();


        $project->name=$request->name;
        $project->description=$request->description;
        $project->due_date=$request->due_date;
        $project->user_id=Auth::id();
        $project->save();
        return response()->json($project,200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $project = project::find($id);
        if(!$project){
            return response()->json(['message'=>'Project not found'],404);
        }
        $project->delete();
        return response()->json(['message'=>'Project deleted successfully'],200);
 
        }


      public function join(Request $request)
{
    $validator = Validator::make($request->all(), [
        'project_code' => 'required|string'
    ]);

    if ($validator->fails()) {
        return response()->json([
            'message' => $validator->errors()
        ], 400);
    }

    $code = strtoupper(trim($request->project_code));

    $project = Project::where('project_code', $code)->first();

    if (!$project) {
        return response()->json([
            'message' => 'Invalid project code.'
        ], 404);
    }

    $project->members()->syncWithoutDetaching([
        Auth::id()
    ]);

    return response()->json([
        'message' => 'Joined successfully.',
        'project' => $project
    ], 200);
}}
