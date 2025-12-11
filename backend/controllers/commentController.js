const { addComment } = require('../models/commentModel');
const { createFile } = require('../models/fileModel');
const { linkFileToTask } = require('../models/taskFileModel');

async function addCommentHandler(req, res) {
  try {
    const { task_id, comment_text } = req.body;
    const user_id = req.user.user_id;
    const comment = await addComment({ task_id, user_id, comment_text });
    res.json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

// multipart form with file field named 'file'
async function uploadFileAndCommentHandler(req, res) {
  try {
    const file = req.file;
    const { task_id, comment_text } = req.body;
    if (!file) return res.status(400).json({ message: 'No file uploaded' });

    const storage_path = `/uploads/${file.filename}`;
    const fileRow = await createFile({ file_name: file.originalname, storage_path, mime_type: file.mimetype, uploaded_by_user_id: req.user.user_id });

    // attach to task_files (optional)
    await linkFileToTask({ task_id, file_id: fileRow.file_id });

    // create comment linking the file
    const comment = await addComment({ task_id, user_id: req.user.user_id, comment_text: comment_text || '', file_id: fileRow.file_id });

    res.json({ file: fileRow, comment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from uploadFileAndCommentHandler' });
  }
}

module.exports = { addCommentHandler, uploadFileAndCommentHandler };
