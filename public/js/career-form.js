/**
 * career-form.js
 * Shared handler for RID Tech Careers forms (Join Team, Job Openings, Internships)
 * with mandatory Resume file validation and base64 upload.
 */
(function (window) {
    'use strict';

    var MAX_RESUME_BYTES = 5 * 1024 * 1024;
    var ALLOWED_EXT = /\.(pdf|doc|docx)$/i;

    function formatSize(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    }

    function readBase64(file) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader();
            reader.onload = function () {
                var raw = String(reader.result || '');
                var commaIdx = raw.indexOf(',');
                resolve(commaIdx !== -1 ? raw.slice(commaIdx + 1) : raw);
            };
            reader.onerror = function () {
                reject(new Error('Could not read resume file.'));
            };
            reader.readAsDataURL(file);
        });
    }

    function showFeedback(el, isSuccess, msg) {
        if (!el) return;
        el.hidden = false;
        el.className = 'rid-car-feedback ' + (isSuccess ? 'is-success' : 'is-error');
        el.textContent = msg;
    }

    window.initRidCareerForm = function (opts) {
        var form = document.getElementById(opts.formId);
        var feedback = document.getElementById(opts.feedbackId);
        var submitBtn = document.getElementById(opts.submitBtnId);
        if (!form) return;

        var fileInput = form.querySelector('input[type="file"][name="resume"]');
        var uploadBox = form.querySelector('.rid-car-upload-box');
        var fileLabelEl = form.querySelector('.rid-car-upload-status');
        var defaultStatusText = fileLabelEl ? fileLabelEl.textContent : 'PDF, DOC or DOCX (Max 5 MB)';

        function updateFileDisplay(file) {
            if (!uploadBox || !fileLabelEl) return;
            if (!file) {
                uploadBox.classList.remove('has-file');
                fileLabelEl.textContent = defaultStatusText;
                return;
            }
            uploadBox.classList.add('has-file');
            fileLabelEl.textContent = file.name + ' (' + formatSize(file.size) + ')';
        }

        if (fileInput) {
            fileInput.addEventListener('change', function () {
                var file = fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;
                if (file && !ALLOWED_EXT.test(file.name)) {
                    showFeedback(feedback, false, 'Invalid file format. Please upload your resume as PDF, DOC, or DOCX.');
                    fileInput.value = '';
                    updateFileDisplay(null);
                    return;
                }
                if (file && file.size > MAX_RESUME_BYTES) {
                    showFeedback(feedback, false, 'Resume exceeds the 5 MB size limit. Please upload a smaller file.');
                    fileInput.value = '';
                    updateFileDisplay(null);
                    return;
                }
                if (feedback && feedback.classList.contains('is-error')) feedback.hidden = true;
                updateFileDisplay(file);
            });
        }

        form.addEventListener('submit', async function (e) {
            e.preventDefault();
            var fd = new FormData(form);
            var payload = {};
            fd.forEach(function (v, k) {
                if (k !== 'resume') payload[k] = typeof v === 'string' ? v : '';
            });

            var appType = payload.applicationType || 'join_team';
            if (!payload.name || !payload.name.trim() || !payload.email || !payload.email.trim() || !payload.phone || !payload.phone.trim() || !payload.message || !payload.message.trim()) {
                showFeedback(feedback, false, 'Please fill in all required fields marked with *.');
                return;
            }
            if (appType === 'job_opening' && !payload.experience) {
                showFeedback(feedback, false, 'Please select your total work experience.');
                return;
            }
            if (appType === 'internship' && (!payload.college || !payload.college.trim())) {
                showFeedback(feedback, false, 'Please enter your College / University & Course details.');
                return;
            }

            var file = fileInput && fileInput.files ? fileInput.files[0] : null;
            if (!file) {
                showFeedback(feedback, false, 'Resume upload is mandatory. Please attach your resume (PDF, DOC, or DOCX).');
                if (fileInput) fileInput.focus();
                return;
            }
            if (!ALLOWED_EXT.test(file.name) || file.size > MAX_RESUME_BYTES) {
                showFeedback(feedback, false, 'Please attach a valid PDF, DOC, or DOCX resume under 5 MB.');
                return;
            }

            submitBtn.disabled = true;
            var btnSpan = submitBtn.querySelector('span');
            var origText = btnSpan ? btnSpan.textContent : 'Submit';
            if (btnSpan) btnSpan.textContent = 'Uploading & Submitting...';

            try {
                payload.resumeName = file.name;
                payload.resumeData = await readBase64(file);

                var res = await fetch('/api/careers/apply', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                var data = await res.json();
                if (data.success) {
                    showFeedback(feedback, true, data.message);
                    form.reset();
                    updateFileDisplay(null);
                } else {
                    showFeedback(feedback, false, data.message || 'Unable to submit application.');
                }
            } catch (err) {
                showFeedback(feedback, false, 'Network error occurred while uploading your resume. Please try again.');
            } finally {
                submitBtn.disabled = false;
                if (btnSpan) btnSpan.textContent = origText;
            }
        });
    };
})(window);
