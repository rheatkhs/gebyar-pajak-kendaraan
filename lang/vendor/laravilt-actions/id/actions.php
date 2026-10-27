<?php

return array (
  'buttons' => 
  array (
    'submit' => 'Kirim',
    'cancel' => 'Batal',
    'confirm' => 'Konfirmasi',
    'close' => 'Tutup',
    'save' => 'Simpan',
    'create' => 'Tambah',
    'update' => 'Perbarui',
    'delete' => 'Hapus',
    'edit' => 'Ubah',
    'view' => 'Lihat',
    'force_delete' => 'Hapus Permanen',
    'restore' => 'Pulihkan',
    'export' => 'Ekspor',
    'import' => 'Impor',
    'replicate' => 'Replicate',
  ),
  'export' => 
  array (
    'label' => 'Ekspor',
    'modal' => 
    array (
      'heading' => 'Export Data',
      'description' => 'Select the format and options for your export.',
      'submit' => 'Ekspor',
    ),
    'messages' => 
    array (
      'success' => 'Export completed successfully.',
      'failed' => 'Export failed. Please try again.',
    ),
  ),
  'import' => 
  array (
    'label' => 'Impor',
    'modal' => 
    array (
      'heading' => 'Import Data',
      'description' => 'Upload a file to import data. Supported formats: XLSX, CSV.',
      'submit' => 'Impor',
    ),
    'fields' => 
    array (
      'file' => 'File',
    ),
    'messages' => 
    array (
      'success' => 'Import completed successfully.',
      'failed' => 'Import failed. Please check your file and try again.',
      'validation_errors' => 'Some rows could not be imported due to validation errors.',
    ),
  ),
  'replicate' => 
  array (
    'label' => 'Replicate',
    'tooltip' => 'Duplicate this record',
    'modal' => 
    array (
      'heading' => 'Replicate Record',
      'description' => 'Are you sure you want to create a copy of this record?',
      'submit' => 'Replicate',
    ),
    'messages' => 
    array (
      'success' => 'Record replicated successfully.',
      'failed' => 'Failed to replicate record. Please try again.',
    ),
  ),
  'modal' => 
  array (
    'confirm_title' => 'Konfirmasi Tindakan',
    'confirm_description' => 'Apakah Anda yakin ingin melakukan tindakan ini?',
    'confirm_action' => 'Konfirmasi :action',
    'confirm_action_description' => 'Apakah Anda yakin ingin :action?',
    'this_action' => 'melakukan tindakan ini',
    'delete_title' => 'Konfirmasi Hapus',
    'delete_description' => 'Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.',
    'force_delete_title' => 'Hapus Permanen',
    'force_delete_description' => 'Apakah Anda yakin ingin menghapus permanen data ini? Tindakan ini tidak dapat dibatalkan.',
    'restore_title' => 'Pulihkan Data',
    'restore_description' => 'Apakah Anda yakin ingin memulihkan data ini?',
    'bulk_force_delete_title' => 'Hapus Permanen Terpilih',
    'bulk_force_delete_description' => 'Apakah Anda yakin ingin menghapus permanen data yang dipilih? Tindakan ini tidak dapat dibatalkan.',
    'bulk_restore_title' => 'Pulihkan Terpilih',
    'bulk_restore_description' => 'Apakah Anda yakin ingin memulihkan data yang dipilih?',
  ),
  'states' => 
  array (
    'loading' => 'Memuat...',
    'processing' => 'Processing...',
    'success' => 'Success!',
    'error' => 'Error!',
  ),
  'confirm_delete_description' => 'Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.',
  'confirm_bulk_delete_description' => 'Apakah Anda yakin ingin menghapus data yang dipilih? Tindakan ini tidak dapat dibatalkan.',
  'messages' => 
  array (
    'action_completed' => 'Action completed successfully',
    'action_failed' => 'Action failed. Please try again.',
    'unauthorized' => 'You are not authorized to perform this action.',
    'created' => 'Record created successfully',
    'updated' => 'Record updated successfully',
    'deleted' => 'Record deleted successfully',
    'bulk_deleted' => 'Records deleted successfully',
    'force_deleted' => 'Record permanently deleted',
    'restored' => 'Record restored successfully',
    'bulk_force_deleted' => ':count records permanently deleted',
    'bulk_restored' => ':count records restored',
    'no_records_selected' => 'No records selected',
    'saved' => 'Changes saved successfully',
  ),
  'tooltips' => 
  array (
    'edit' => 'Edit this item',
    'delete' => 'Delete this item',
    'view' => 'View details',
    'download' => 'Download',
    'copy' => 'Copy to clipboard',
    'force_delete' => 'Permanently delete this item',
    'restore' => 'Restore this item',
  ),
);
