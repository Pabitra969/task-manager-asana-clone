const { addComment, deleteComment, updateComment, getCommentsByTaskId } = require('../models/commentModel');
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
    if(!comment_text) return res.status(400).json({ message: 'No comment_text provided' });

    if (!file) return res.status(400).json({ message: 'No file uploaded' });

    const storage_path = `/upload/${file.filename}`;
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

async function deleteCommentHandler(req, res) {
  try {
    const { comment_id } = req.params;
    if(!comment_id) return res.status(400).json({ message: 'No comment_id provided' });
    const deletedComment = await deleteComment(comment_id);
    if (!deletedComment) return res.status(404).json({ message: 'Comment not found' });
    res.json({ message: 'Comment deleted successfully' });  
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from deleteCommentHandler' });
  }
}

async function updateCommentHandler(req, res) {
  try {
    const { comment_id } = req.params;
    if(!comment_id) return res.status(400).json({ message: 'No comment_id provided' });
    const { comment_text } = req.body;  
    if(!comment_text) return res.status(400).json({ message: 'No comment_text provided' });
    const updatedComment = await updateComment(comment_id, comment_text);
    res.json(updatedComment);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Server error from updateCommentHandler' });
  }
}

async function getAllComments(req, res) {
  try {
    const { id } = req.params;
    if(!id) return res.status(400).json({ message: 'No task_id provided' });
    const comments = await getCommentsByTaskId(id);
    res.json(comments);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Server error from getAllComments' });
  }
}


module.exports = { addCommentHandler, uploadFileAndCommentHandler, deleteCommentHandler, updateCommentHandler, getAllComments };
