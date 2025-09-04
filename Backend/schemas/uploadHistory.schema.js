const mongoose = require('mongoose');
const uploadHistorySchema = new mongoose.Schema({
    filename:{ 
        type: String, 
        required: true,
    },
    students_count:{ 
        type: Number, 
        required: true,
    },
    upload_date:{ 
        type: Date, 
        default: Date.now,
    }
});

module.exports = mongoose.model('UploadHistory', uploadHistorySchema);