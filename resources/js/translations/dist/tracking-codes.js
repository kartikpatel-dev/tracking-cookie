"use strict";
exports.__esModule = true;
exports.ensureTranslations = exports.trackingCodeTranslations = void 0;
// resources/js/translations/tracking-codes.ts
exports.trackingCodeTranslations = {
    // Cookie Banner
    'cookie_banner_title': 'Cookie Consent',
    'cookie_banner_description': 'We use cookies to improve your experience. By accepting, you agree to our use of tracking codes.',
    'accept_all_button': 'Accept All',
    'reject_all_button': 'Reject All',
    // Tracking Codes
    'tracking_codes_title': 'Tracking Codes',
    'manage_tracking_codes': 'Manage Tracking Codes',
    'add_tracking_code_button': 'Add Tracking Code',
    'tracking_codes_list_title': 'Your Tracking Codes',
    'no_tracking_codes_message': 'No tracking codes found. Add your first tracking code!',
    'edit_button': 'Edit',
    'delete_button': 'Delete',
    // Form
    'create_tracking_code_title': 'Create Tracking Code',
    'back_to_list': 'Back to List',
    'create_tracking_code_form_title': 'Add New Tracking Code',
    'tracking_code_name_label': 'Name',
    'tracking_code_name_placeholder': 'e.g., Google Analytics, Facebook Pixel',
    'tracking_code_name_required': 'Name is required',
    'tracking_code_script_label': 'Tracking Code',
    'tracking_code_script_placeholder': 'Paste your JavaScript code here (without <script> tags)',
    'tracking_code_script_help': 'Note: Do not include <script> tags. They will be added automatically.',
    'tracking_code_script_required': 'Tracking code is required',
    // Buttons
    'cancel_button': 'Cancel',
    'create_button': 'Create',
    'creating_button': 'Creating...',
    'update_button': 'Update',
    'updating_button': 'Updating...',
    // Delete Dialog
    'delete_confirmation_title': 'Delete Tracking Code',
    'delete_confirmation_message': 'Are you sure you want to delete this tracking code? This action cannot be undone.',
    'delete_confirmation_confirm': 'Delete',
    'delete_confirmation_cancel': 'Cancel'
};
// Helper function to ensure keys exist
exports.ensureTranslations = function () {
    // This function can be used to check if all keys are properly extracted
    return Object.keys(exports.trackingCodeTranslations);
};
