import React from "react";

const StepKonfirmasi = ({
  formData,
  matchedPrice,
  kabupatenAsalName,
  kabupatenTujuanName,
  alamatAsal,
  alamatTujuan,
  vehicleLabel, // optional: nama jenis kendaraan (bukan ID)
  serviceLabel, // optional: nama jenis layanan (bukan ID)
}) => {
  // fallback kalau belum kirim label dari parent
  const kendaraanText = vehicleLabel || formData.jenis_kendaraan || "-";
  const layananText = serviceLabel || formData.jenis_pengiriman || "-";

  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
          <span className="text-5xl">📋</span>
        </div>
        <h3 className="font-bold text-3xl text-gray-800 mb-2">
          Ringkasan Pemesanan Anda
        </h3>
        <p className="text-gray-500">
          Periksa kembali detail pemesanan sebelum konfirmasi
        </p>
      </div>

      {/* Ringkasan rute & layanan */}
      <div className="space-y-6 p-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border-2 border-gray-100 mb-8">
        {/* Rute */}
        <div className="flex justify-between items-center py-3 border-b border-gray-200">
          <span className="font-semibold text-gray-600">Rute Pengiriman</span>
          <span className="font-bold text-gray-800 text-right">
            {kabupatenAsalName || "-"} → {kabupatenTujuanName || "-"}
          </span>
        </div>

        {/* Alamat detail */}
        <div className="flex justify-between items-start py-3 border-b border-gray-200">
          <span className="font-semibold text-gray-600">Detail Alamat</span>
          <span className="text-right text-sm text-gray-700 max-w-xs">
            <span className="block">Asal: {alamatAsal || "-"}</span>
            <span className="block">Tujuan: {alamatTujuan || "-"}</span>
          </span>
        </div>

        {/* Jenis Kendaraan */}
        <div className="flex justify-between items-center py-3 border-b border-gray-200">
          <span className="font-semibold text-gray-600">Jenis Kendaraan</span>
          <span className="font-bold text-gray-800 text-right">
            {kendaraanText}
          </span>
        </div>

        {/* Jenis Layanan */}
        <div className="flex justify-between items-center py-3 border-b border-gray-200">
          <span className="font-semibold text-gray-600">Jenis Layanan</span>
          <span className="font-bold text-gray-800 text-right">
            {layananText}
          </span>
        </div>

        {/* Asuransi */}
        <div className="flex justify-between items-center py-3 border-b border-gray-200">
          <span className="font-semibold text-gray-600">Opsi Asuransi</span>
          <span className="font-bold text-gray-800 text-right">
            {formData.asuransi === "dengan"
              ? "Dengan Asuransi"
              : "Tanpa Asuransi"}
          </span>
        </div>

        {/* Nilai kendaraan */}
        {formData.asuransi === "dengan" && formData.harga_kendaraan && (
          <div className="flex justify-between items-center py-3">
            <span className="font-semibold text-gray-600">Nilai Kendaraan</span>
            <span className="font-bold text-gray-800 text-right">
              Rp{" "}
              {parseInt(formData.harga_kendaraan, 10).toLocaleString("id-ID")}
            </span>
          </div>
        )}
      </div>

      {/* Informasi pemesan */}
      <h4 className="font-bold text-2xl text-gray-800 mb-6">
        Informasi Kontak Pemesan
      </h4>
      <div className="space-y-4 p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border-2 border-orange-100 mb-8">
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-32">Nama:</span>
          <span className="text-gray-800 font-medium flex-1">
            {formData.nama_pemesan || "-"}
          </span>
        </div>
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-32">Telepon:</span>
          <span className="text-gray-800 font-medium flex-1">
            {formData.telpon_pemesan || "-"}
          </span>
        </div>
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-32">Email:</span>
          <span className="text-gray-800 font-medium flex-1">
            {formData.email_pemesan || "-"}
          </span>
        </div>
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-32">Alamat:</span>
          <span className="text-gray-800 font-medium flex-1">
            {formData.alamat_pemesan || "-"}
          </span>
        </div>
        {formData.catatan && (
          <div className="flex items-start">
            <span className="font-semibold text-gray-600 w-32">Catatan:</span>
            <span className="text-gray-800 font-medium flex-1">
              {formData.catatan}
            </span>
          </div>
        )}
      </div>

      {/* Total harga */}
      <div className="p-6 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-xl shadow-lg border border-blue-900">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm font-semibold text-blue-100 uppercase tracking-wide">
              Total Estimasi Biaya
            </p>
            {matchedPrice && (
              <p className="text-xs text-blue-200 mt-1">
                Termasuk ongkir dasar Rp{" "}
                {Number(matchedPrice.base_price || 0).toLocaleString("id-ID")}
                {formData.asuransi === "dengan" && " + premi asuransi"}
              </p>
            )}
          </div>
          <p className="text-3xl font-bold text-white">
            Rp {Number(formData.harga_final || 0).toLocaleString("id-ID")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepKonfirmasi;
