<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class project extends Model
{
    protected $fillable = [
        'name',
        'description',
        'due_date',
        'user_id'
    ];
public function tasks(){
    return $this->hasMany(Task::class);
}
}
