import Swal from "sweetalert2";

const PRIMARY_COLOR = "#BA9A58"; // Ubah ke #971A17 jika Anda memakai tema marun

/**
 * Menampilkan popup loading saat proses simpan ke Supabase berjalan
 */
export function showSavingAlert(
  title = "Menyimpan Perubahan...",
  text = "Memvalidasi token CSRF & menyinkronkan data ke Supabase.",
) {
  Swal.fire({
    title,
    text,
    allowOutsideClick: false,
    allowEscapeKey: false,
    showConfirmButton: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });
}

/**
 * Menampilkan popup sukses setelah perubahan berhasil disimpan
 */
export function showSuccessAlert(title: string, text?: string) {
  return Swal.fire({
    icon: "success",
    title,
    text,
    confirmButtonText: "OK",
    confirmButtonColor: PRIMARY_COLOR,
    timer: 2500,
    timerProgressBar: true,
  });
}

/**
 * Menampilkan popup error jika proses simpan gagal
 */
export function showErrorAlert(title: string, text?: string) {
  return Swal.fire({
    icon: "error",
    title,
    text,
    confirmButtonText: "Tutup",
    confirmButtonColor: "#dc2626",
  });
}

/**
 * Notifikasi Toast ringan saat menambah/mengubah item di form
 */
export function showActionToast(
  title: string,
  icon: "success" | "info" | "warning" | "error" = "success",
) {
  return Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
  });
}

/**
 * Dialog konfirmasi sebelum menghapus item dari daftar
 */
export async function confirmDelete(itemName: string): Promise<boolean> {
  const result = await Swal.fire({
    title: "Hapus Data?",
    text: `"${itemName}" akan dihapus dari daftar. Perubahan permanen berlaku setelah Anda klik Simpan.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#64748b",
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
    reverseButtons: true,
  });

  return result.isConfirmed;
}
