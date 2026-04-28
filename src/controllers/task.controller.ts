import { Request, response, Response } from "express";
import Task from "../models/task.model";
import Project from "../models/project.model";
import User from "../models/user.model";
import { validateCreateTask } from "../validations/task.validation";

export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description, projectId, assignedTo } = req.body;

    const errors = validateCreateTask({ title });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors
      });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    if (assignedTo) {
      const user = await User.findById(assignedTo);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Assigned user not found"
        });
      }
    }

    const task = await Task.create({
      title,
      description,
      project: projectId,
      assignedTo: assignedTo || undefined,
      createdBy: req.user!.userId,
      status: "todo"
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const getTasks = async (_req: Request, res: Response) => {
  try {
    const tasks = await Task.find()
      .populate("project", "name")
      .populate("assignedTo", "name email role")
      .populate("createdBy", "name email role");

    return res.status(200).json({
      success: true,
      message: "Tasks fetched successfully",
      data: tasks
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const updateTaskStatus = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const allowed: string[] = ["todo", "in-progress", "done"];
    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }

    const userId = req.user!.userId;
    const userRole = req.user!.role;

    const isAssignedUser = task.assignedTo?.toString() === userId;

    if (userRole !== "admin" && !isAssignedUser) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this task"
      });
    }

    task.status = status;
    await task.save();

    return res.status(200).json({
      success: true,
      message: "Task status updated successfully",
      data: task
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};



export const deleteTask = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    if (req.user!.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete tasks"
      });
    }

    await Task.findByIdAndDelete(taskId);
    // console.log("Deleting task with ID:", taskId);
    // return res.status(200).json({ success: true, message: "Task deleted successfully" });

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};