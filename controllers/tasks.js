const { Task } = require('../models/task');
const CustomError = require('../lib/custom-error');

async function getAllTasks(req, res, next) {
  try {
    const { query, completed, sort = '-createdAt' } = req.query;

    const filters = { author: req.user.id };

    if (query) {
      filters.name = { $regex: query, $options: 'i' };
    }

    if (completed) {
      filters.completed = completed === 'true' ? true : false;
    }

    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 10;

    const options = {
      sort,
      skip: (page - 1) * limit,
      limit,
    };

    const [tasks, total] = await Promise.all([
      Task.find(filters, null, options),
      Task.countDocuments(filters),
    ]);

    res.status(200).json({ success: true, data: { tasks, totalPages: Math.ceil(total / limit) } });
  } catch (error) {
    next(error);
  }
}

async function getTask(req, res, next) {
  try {
    const { taskId } = req.params;

    const task = await Task.findOne({ _id: taskId, author: req.user.id });

    if (!task) {
      throw new CustomError('Task Not Found!', 404);
    }

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

async function createTask(req, res, next) {
  try {
    const createdTask = await Task.create({ ...req.body, author: req.user.id });
    res.status(201).json({ success: true, data: createdTask });
  } catch (error) {
    next(error);
  }
}

async function editTask(req, res, next) {
  try {
    const { taskId } = req.params;

    const editedTask = await Task.findOneAndUpdate({ _id: taskId, author: req.user.id }, req.body, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!editedTask) {
      throw new CustomError('Task Not Found!', 404);
    }

    res.status(200).json({ success: true, data: editedTask });
  } catch (error) {
    next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    const { taskId } = req.params;

    const deletedTask = await Task.findOneAndDelete({ _id: taskId, author: req.user.id });

    if (!deletedTask) {
      throw new CustomError('Task Not Found!', 404);
    }

    res.status(200).json({ success: true, data: deletedTask });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAllTasks, getTask, createTask, editTask, deleteTask };
