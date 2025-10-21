<?php

namespace App\Http\Controllers;

use App\Models\Todo;
use Illuminate\Http\Request;

class TodoController extends Controller
{
    // List all todos
    public function index()
    {
        return Todo::orderBy('created_at', 'desc')->get();
    }

    // Create a new todo
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string'
        ]);

        $todo = Todo::create($request->all());
        return response()->json($todo, 201);
    }

    // Show single todo
    public function show(Todo $todo)
    {
        return $todo;
    }

    // Update todo
    public function update(Request $request, Todo $todo)
    {
        $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'completed' => 'boolean'
        ]);

        $todo->update($request->all());
        return response()->json($todo);
    }

    // Delete todo
    public function destroy(Todo $todo)
    {
        $todo->delete();
        return response()->json(null, 204);
    }
}
