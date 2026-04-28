import { Request, Response } from "express";
import Project from "../models/project.model";
import User from "../models/user.model";
import { validateCreateProject } from "../validations/project.validation";

export const createProject = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;

    const errors = validateCreateProject({ name, description });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors
      });
    }

    const userId = req.user!.userId;
    const project = await Project.create({
    name,
    description,
    owner: userId,
    members: [userId]
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const getProjects = async (_req: Request, res: Response) => {
  try {
    const projects = await Project.find()
      .populate("owner", "name email role")
      .populate("members", "name email role");

    return res.status(200).json({
      success: true,
      message: "Projects fetched successfully",
      data: projects
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const addMemberToProject = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const { memberId } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    const member = await User.findById(memberId);
    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found"
      });
    }

    if (project.members.includes(member._id)) {
      return res.status(400).json({
        success: false,
        message: "Member already exists in project"
      });
    }

    project.members.push(member._id);
    await project.save();

    return res.status(200).json({
      success: true,
      message: "Member added successfully",
      data: project
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};